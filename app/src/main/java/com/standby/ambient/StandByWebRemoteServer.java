package com.standby.ambient;

import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.Inet4Address;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.net.NetworkInterface;
import java.net.ServerSocket;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.util.Collections;
import java.util.List;

public class StandByWebRemoteServer {

    public interface RemoteCommandCallback {
        void onRemoteCommand(String action, String payload);
    }

    private final int port = 8080;
    private final RemoteCommandCallback callback;
    private ServerSocket serverSocket;
    private volatile boolean running = false;
    private Thread serverThread;

    private static volatile String latestStateJson = "{}";

    public StandByWebRemoteServer(RemoteCommandCallback callback) {
        this.callback = callback;
    }

    public static void updateLiveState(String json) {
        if (json != null && !json.isEmpty()) {
            latestStateJson = json;
        }
    }

    public boolean isRunning() { return running; }

    public synchronized void start() {
        if (running) return;
        running = true;
        serverThread = new Thread(() -> {
            try {
                ServerSocket ss = new ServerSocket();
                ss.setReuseAddress(true);
                ss.bind(new InetSocketAddress(port));
                serverSocket = ss;
                while (running && !ss.isClosed()) {
                    try {
                        final Socket client = ss.accept();
                        client.setSoTimeout(4000);
                        Thread worker = new Thread(() -> handleClient(client), "StandByRemoteClient");
                        worker.setDaemon(true);
                        worker.start();
                    } catch (Exception ignored) {}
                }
            } catch (Exception ignored) {
                running = false;
            }
        }, "StandByWebRemote");
        serverThread.setDaemon(true);
        serverThread.start();
    }

    public synchronized void stop() {
        running = false;
        try { if (serverSocket != null) serverSocket.close(); } catch (Exception ignored) {}
        serverSocket = null;
    }

    public String getServerUrl() {
        String ip = getPreferredLocalIpv4();
        return ip != null ? ("http://" + ip + ":" + port) : "";
    }

    public static String getPreferredLocalIpv4() {
        String wifiOrEth = null;
        String hotspot = null;
        String fallback = null;
        try {
            List<NetworkInterface> ifaces = Collections.list(NetworkInterface.getNetworkInterfaces());
            for (NetworkInterface nif : ifaces) {
                if (!nif.isUp() || nif.isLoopback() || nif.isVirtual()) continue;
                String name = nif.getName() != null ? nif.getName().toLowerCase() : "";
                if (name.startsWith("rmnet") || name.startsWith("r_rmnet") || name.startsWith("ccmni")
                        || name.startsWith("clat") || name.startsWith("v4-") || name.startsWith("epdg")
                        || name.startsWith("tun") || name.startsWith("tap") || name.startsWith("ppp")
                        || name.startsWith("p2p") || name.startsWith("dummy") || name.startsWith("lo")) {
                    continue;
                }
                for (InetAddress addr : Collections.list(nif.getInetAddresses())) {
                    if (addr instanceof Inet4Address && !addr.isLoopbackAddress() && !addr.isLinkLocalAddress()) {
                        String host = addr.getHostAddress();
                        if (host == null || host.startsWith("169.254.")) continue;
                        if (name.startsWith("wlan") || name.startsWith("eth")) {
                            if (wifiOrEth == null) wifiOrEth = host;
                        } else if (name.startsWith("swlan") || name.startsWith("ap")) {
                            if (hotspot == null) hotspot = host;
                        } else if (fallback == null) {
                            fallback = host;
                        }
                    }
                }
            }
        } catch (Exception ignored) {}
        if (wifiOrEth != null) return wifiOrEth;
        if (hotspot != null) return hotspot;
        return fallback;
    }

    private String readLineAscii(InputStream in) throws Exception {
        ByteArrayOutputStream buf = new ByteArrayOutputStream();
        int prev = -1, cur;
        while ((cur = in.read()) != -1) {
            if (cur == '\n') {
                byte[] arr = buf.toByteArray();
                int len = (prev == '\r' && arr.length > 0) ? arr.length - 1 : arr.length;
                return new String(arr, 0, len, StandardCharsets.US_ASCII);
            }
            if (buf.size() == 0 && cur == 0x16) return null;
            buf.write(cur);
            prev = cur;
            if (buf.size() > 8192) break;
        }
        return buf.size() == 0 ? null : new String(buf.toByteArray(), StandardCharsets.US_ASCII);
    }

    private void handleClient(Socket socket) {
        try (Socket s = socket) {
            InputStream in = s.getInputStream();
            String reqLine = readLineAscii(in);
            if (reqLine == null || reqLine.isEmpty()) return;

            int contentLength = 0;
            String line;
            while ((line = readLineAscii(in)) != null && !line.isEmpty()) {
                if (line.toLowerCase().startsWith("content-length:")) {
                    try { contentLength = Integer.parseInt(line.substring(15).trim()); } catch (Exception ignored) {}
                }
            }

            if (reqLine.startsWith("OPTIONS ")) {
                sendResponse(s.getOutputStream(), "204 No Content", "text/plain", "");
                return;
            }
            if (reqLine.startsWith("GET /favicon")) {
                sendResponse(s.getOutputStream(), "204 No Content", "image/x-icon", "");
                return;
            }
            if (reqLine.startsWith("GET /api/state")) {
                sendResponse(s.getOutputStream(), "200 OK", "application/json; charset=utf-8", latestStateJson);
                return;
            }
            if (reqLine.startsWith("POST /api/cmd")) {
                int len = Math.max(0, Math.min(contentLength, 16384));
                byte[] raw = new byte[len];
                int read = 0;
                while (read < len) {
                    int r = in.read(raw, read, len - read);
                    if (r < 0) break;
                    read += r;
                }
                String body = new String(raw, 0, read, StandardCharsets.UTF_8);
                try {
                    JSONObject obj = new JSONObject(body);
                    String action = obj.optString("action", "");
                    String payload = obj.optString("payload", "");
                    if (callback != null && !action.isEmpty()) callback.onRemoteCommand(action, payload);
                } catch (Exception ignored) {}
                sendResponse(s.getOutputStream(), "200 OK", "application/json; charset=utf-8", "{\"ok\":true}");
            } else {
                sendResponse(s.getOutputStream(), "200 OK", "text/html; charset=utf-8", buildRemoteHtml());
            }
        } catch (Exception ignored) {}
    }

    private void sendResponse(OutputStream out, String status, String mime, String body) throws Exception {
        byte[] bytes = body.getBytes(StandardCharsets.UTF_8);
        String headers = "HTTP/1.1 " + status + "\r\nContent-Type: " + mime + "\r\nContent-Length: " + bytes.length
                + "\r\nCache-Control: no-store"
                + "\r\nAccess-Control-Allow-Origin: *\r\nAccess-Control-Allow-Methods: GET, POST, OPTIONS\r\nAccess-Control-Allow-Headers: Content-Type\r\nConnection: close\r\n\r\n";
        out.write(headers.getBytes(StandardCharsets.UTF_8));
        out.write(bytes);
        out.flush();
    }

    private String buildRemoteHtml() {
        return "<!DOCTYPE html><html><head><meta name='viewport' content='width=device-width,initial-scale=1,maximum-scale=1'>"
            + "<title>StandBy Co-Pilot & Jam</title><style>"
            + ":root{--acc:#C7A7FF;--ice:#A8D8FF;--sp:#1ED760;--bg:#05060a;}"
            + "*{box-sizing:border-box;-webkit-tap-highlight-color:transparent;}"
            + "body{margin:0;padding:18px 15px 52px;background:radial-gradient(circle at 20% 0%,rgba(199,167,255,.14),transparent 45%),radial-gradient(circle at 85% 95%,rgba(30,215,96,.09),transparent 45%),var(--bg);color:#f5f6fa;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:480px;margin-inline:auto;}"
            + "svg{width:17px;height:17px;stroke:currentColor;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;flex-shrink:0;}"
            + ".top{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;padding:0 4px;}"
            + ".brand{font-size:11.5px;letter-spacing:.24em;font-weight:700;color:#fff;}"
            + ".pill{font-size:11px;padding:5px 11px;border-radius:999px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);color:#e2e8f5;}"
            + ".card{background:linear-gradient(155deg,#13151e,#0b0c12);border:1px solid rgba(255,255,255,.1);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 18px 40px rgba(0,0,0,.7);border-radius:24px;padding:16px;margin-bottom:12px;}"
            + ".now{display:flex;align-items:center;gap:14px;}"
            + ".art-wrap{width:62px;height:62px;border-radius:16px;overflow:hidden;position:relative;flex-shrink:0;border:1px solid rgba(255,255,255,.16);background:linear-gradient(135deg,#2a2144,#142538);display:flex;align-items:center;justify-content:center;}"
            + ".art{width:100%;height:100%;object-fit:cover;display:none;}"
            + ".disc{display:flex;align-items:center;justify-content:center;color:var(--acc);}"
            + ".ntitle{font-size:16px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}"
            + ".nart{font-size:12.5px;color:#9ea5b8;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}"
            + ".meta{display:flex;gap:8px;flex-wrap:wrap;margin-top:11px;font-size:11px;color:var(--ice);}"
            + ".lyrics-box{margin-top:12px;padding:11px 14px;border-radius:16px;background:rgba(0,0,0,.38);border:1px solid rgba(255,255,255,.08);text-align:center;}"
            + ".lyr-cur{font-size:13.5px;font-weight:600;color:#fff;line-height:1.35;}"
            + ".lyr-nxt{font-size:11.5px;color:rgba(255,255,255,.42);margin-top:4px;}"
            + ".transport{display:flex;align-items:center;justify-content:center;gap:14px;margin:4px 0 12px;}"
            + ".cbtn{width:46px;height:46px;border-radius:50%;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:transform .12s;}"
            + ".cbtn.play{width:60px;height:60px;background:linear-gradient(135deg,rgba(199,167,255,.38),rgba(117,230,247,.25));border-color:rgba(199,167,255,.7);box-shadow:0 10px 26px rgba(199,167,255,.28);}"
            + ".cbtn:active,.ibtn:active,.jbtn:active{transform:scale(.92);}"
            + "h2{margin:0 0 10px;font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:#7e869c;}"
            + ".grid2{display:grid;grid-template-columns:1fr 1fr;gap:8px;}"
            + ".grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;}"
            + ".grid4{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;}"
            + ".ibtn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:10px 8px;border-radius:14px;border:1px solid rgba(255,255,255,.11);background:rgba(255,255,255,.045);color:#f2f4fa;font-size:11.5px;font-weight:600;cursor:pointer;transition:transform .12s,background .2s,border-color .2s;}"
            + ".ibtn.acc{background:linear-gradient(135deg,rgba(199,167,255,.26),rgba(117,230,247,.16));border-color:rgba(199,167,255,.55);}"
            + ".ibtn.on{background:rgba(30,215,96,.18);border-color:var(--sp);color:var(--sp);}"
            + ".slrow{display:flex;align-items:center;gap:10px;margin-top:11px;font-size:12px;color:#cfd4e4;}"
            + ".slrow span.lbl{width:78px;display:flex;align-items:center;gap:6px;}"
            + "input[type=range]{flex:1;accent-color:var(--acc);}"
            + ".row-inp{display:flex;gap:8px;margin-bottom:8px;}"
            + "input[type=text]{flex:1;width:100%;padding:11px 14px;border-radius:14px;border:1px solid rgba(255,255,255,.14);background:rgba(0,0,0,.42);color:#fff;font-size:13px;outline:none;}"
            + ".jrow{display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.07);}"
            + ".jimg{width:40px;height:40px;border-radius:8px;object-fit:cover;background:#1c1d26;flex-shrink:0;}"
            + ".jtxt{flex:1;min-width:0;}"
            + ".jt{font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}"
            + ".ja{font-size:11px;color:#9ea5b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}"
            + ".jbtn{padding:6px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.08);color:#fff;font-size:11px;font-weight:600;cursor:pointer;flex-shrink:0;}"
            + ".jbtn.acc{background:var(--sp);border-color:var(--sp);color:#08120B;}"
            + "#st{position:fixed;bottom:14px;left:50%;transform:translateX(-50%);padding:8px 18px;border-radius:999px;background:rgba(20,22,30,.96);border:1px solid rgba(199,167,255,.45);font-size:12px;color:#fff;opacity:0;transition:opacity .25s;pointer-events:none;z-index:99;}"
            + "#st.show{opacity:1;}"
            + "</style></head><body>"
            + "<div class='top'><span class='brand'>STANDBY · CO-PILOT</span><span class='pill' id='batt'>--%</span></div>"
            + "<div class='card'><div class='now'><div class='art-wrap'><div class='disc' id='t-disc'><svg viewBox='0 0 24 24'><path d='M9 18V5l12-2v13'/><circle cx='6' cy='18' r='3'/><circle cx='18' cy='16' r='3'/></svg></div><img class='art' id='t-img' alt=''/></div>"
            + "<div style='min-width:0;flex:1;'><div class='ntitle' id='t-title'>Connecting...</div><div class='nart' id='t-art'>StandBy Desk Hub</div></div></div>"
            + "<div class='lyrics-box' id='lyr-wrap' style='display:none;'><div class='lyr-cur' id='lyr-cur'></div><div class='lyr-nxt' id='lyr-nxt'></div></div>"
            + "<div class='meta'><span id='m-ws'>Layout: --</span><span>·</span><span id='m-pomo'>Focus: 25:00</span></div></div>"
            + "<div class='card'><h2>Playback</h2>"
            + "<div class='transport'>"
            + "<button class='cbtn' onclick=\"cmd('prev')\"><svg viewBox='0 0 24 24'><line x1='6' y1='6' x2='6' y2='18'/><polygon points='18,6 9,12 18,18' fill='currentColor' stroke='none'/></svg></button>"
            + "<button class='cbtn play' id='pp-btn' onclick=\"cmd('playpause')\"><svg viewBox='0 0 24 24'><polygon points='7,5 20,12 7,19' fill='currentColor' stroke='none'/></svg></button>"
            + "<button class='cbtn' onclick=\"cmd('next')\"><svg viewBox='0 0 24 24'><line x1='18' y1='6' x2='18' y2='18'/><polygon points='6,6 15,12 6,18' fill='currentColor' stroke='none'/></svg></button>"
            + "</div>"
            + "<div class='grid4'>"
            + "<button class='ibtn' id='shuf-btn' onclick=\"cmd('shuffle')\"><span>Shuffle</span></button>"
            + "<button class='ibtn' id='rep-btn' onclick=\"cmd('repeat')\"><span>Repeat</span></button>"
            + "<button class='ibtn' id='lk-btn' onclick=\"cmd('like')\"><span>Save ✓</span></button>"
            + "<button class='ibtn' onclick=\"cmd('lyrics')\"><span>Lyrics</span></button>"
            + "</div>"
            + "<div class='slrow'><span class='lbl'>Vol</span><input id='vol' type='range' min='0' max='100' value='60' oninput=\"deb('volume',this.value)\"/><span id='vol-v'>60%</span></div>"
            + "<div class='slrow'><span class='lbl'>Light</span><input id='br' type='range' min='5' max='100' value='70' oninput=\"deb('brightness',this.value)\"/><span id='br-v'>70%</span></div></div>"
            + "<div class='card'><h2>Jam Queue · Add Songs to Tablet</h2>"
            + "<div class='row-inp'><input type='text' id='jam-q' placeholder='Search Spotify song or artist...' onkeydown=\"if(event.key==='Enter')cmd('jam_search',this.value)\"/><button class='ibtn acc' style='flex:0 0 78px;' onclick=\"cmd('jam_search',document.getElementById('jam-q').value)\">Search</button></div>"
            + "<div id='jam-res'></div></div>"
            + "<div class='card'><h2>Screens &amp; Layouts</h2><div class='grid3'>"
            + "<button class='ibtn' onclick=\"cmd('nav','music')\">Player</button><button class='ibtn' onclick=\"cmd('nav','spotify')\">Spotify</button><button class='ibtn' onclick=\"cmd('nav','clock')\">Clock</button>"
            + "<button class='ibtn' onclick=\"cmd('nav','stopwatch')\">Timer</button><button class='ibtn' onclick=\"cmd('nav','pomodoro')\">Focus</button><button class='ibtn' onclick=\"cmd('nav','history')\">History</button>"
            + "</div><div class='grid3' style='margin-top:8px;'>"
            + "<button class='ibtn acc' onclick=\"cmd('next_layout')\">Next Layout</button><button class='ibtn' onclick=\"cmd('next_music_layout')\">Music Face</button><button class='ibtn' onclick=\"cmd('next_clock_layout')\">Clock Face</button>"
            + "</div></div>"
            + "<div class='card'><h2>Quick Actions &amp; Timers</h2><div class='grid2'>"
            + "<button class='ibtn acc' onclick=\"cmd('pomo_toggle')\">Focus Start/Pause</button><button class='ibtn' onclick=\"cmd('pomo_reset')\">Focus Reset</button>"
            + "<button class='ibtn' onclick=\"cmd('sw_toggle')\">Timer Start/Pause</button><button class='ibtn' onclick=\"cmd('sw_lap')\">Timer Lap</button>"
            + "<button class='ibtn' id='dim-btn' onclick=\"cmd('toggle_aod')\">Night Dim</button><button class='ibtn' id='rain-btn' onclick=\"cmd('toggle_rain')\">Rain Mix</button>"
            + "<button class='ibtn' onclick=\"cmd('wake_island')\">Wake Island</button><button class='ibtn' onclick=\"cmd('undo')\">Undo Last</button>"
            + "</div></div>"
            + "<div class='card'><h2>Desk Sticky Note</h2>"
            + "<div class='row-inp'><input type='text' id='note' placeholder='Pin a note to Dynamic Island...'/></div>"
            + "<div class='grid2'><button class='ibtn acc' onclick=\"cmd('sticky',document.getElementById('note').value)\">Pin Note</button><button class='ibtn' onclick=\"cmd('sticky','')\">Clear Note</button></div></div>"
            + "<div id='st'></div>"
            + "<script>var tm=null,stEl=document.getElementById('st'),busySl=false,lastArt='',lastJam='',tImg=document.getElementById('t-img'),tDisc=document.getElementById('t-disc');"
            + "tImg.onload=function(){tImg.style.display='block';tDisc.style.display='none';};tImg.onerror=function(){tImg.style.display='none';tDisc.style.display='flex';};"
            + "function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\"/g,'&quot;');}"
            + "var playSvg=\"<svg viewBox='0 0 24 24'><polygon points='7,5 20,12 7,19' fill='currentColor' stroke='none'/></svg>\";"
            + "var pauseSvg=\"<svg viewBox='0 0 24 24'><rect x='6' y='5' width='4' height='14' rx='1.5' fill='currentColor' stroke='none'/><rect x='14' y='5' width='4' height='14' rx='1.5' fill='currentColor' stroke='none'/></svg>\";"
            + "function toast(m){stEl.textContent=m;stEl.classList.add('show');clearTimeout(tm);tm=setTimeout(()=>stEl.classList.remove('show'),1700);}"
            + "function cmd(a,p=''){fetch('/api/cmd',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:a,payload:String(p)})}).then(()=>{toast('Done: '+a.replace(/_/g,' '));setTimeout(sync,240);setTimeout(sync,700);}).catch(()=>toast('Connection lost'));}"
            + "var dbs={};function deb(a,v){busySl=true;document.getElementById(a==='volume'?'vol-v':'br-v').textContent=v+'%';clearTimeout(dbs[a]);dbs[a]=setTimeout(()=>{busySl=false;cmd(a,v);},130);}"
            + "function sync(){fetch('/api/state').then(r=>r.json()).then(d=>{if(!d||!d.title)return;document.getElementById('t-title').textContent=d.title;document.getElementById('t-art').textContent=d.artist||'StandBy';if(d.artwork&&d.artwork!==lastArt){lastArt=d.artwork;tImg.src=d.artwork;}else if(!d.artwork){lastArt='';tImg.style.display='none';tDisc.style.display='flex';}document.getElementById('pp-btn').innerHTML=d.isPlaying?pauseSvg:playSvg;document.getElementById('batt').textContent=(d.battery||100)+'%';document.getElementById('m-ws').textContent='Layout: '+(d.workspace||'Default');document.getElementById('m-pomo').textContent=(d.pomoPhase||'FOCUS')+': '+(d.pomoTime||'25:00');var sb=document.getElementById('shuf-btn');sb.classList.toggle('on',!!(d.shuffle||d.smartShuffle));sb.textContent=d.smartShuffle?'Smart ✨':'Shuffle';document.getElementById('lk-btn').classList.toggle('on',!!d.liked);document.getElementById('dim-btn').classList.toggle('on',!!d.aod);document.getElementById('rain-btn').classList.toggle('on',!!d.rain);var lw=document.getElementById('lyr-wrap');if(d.lyricCur){lw.style.display='block';document.getElementById('lyr-cur').textContent=d.lyricCur;document.getElementById('lyr-nxt').textContent=d.lyricNext||'';}else{lw.style.display='none';}var jr=d.jamResults||[],js=JSON.stringify(jr);if(js!==lastJam){lastJam=js;document.getElementById('jam-res').innerHTML=jr.map(x=>{var u=String(x.uri||'').replace(/[^a-zA-Z0-9:_]/g,'');return \"<div class='jrow'><img class='jimg' src='\"+esc(x.img||'')+\"'/><div class='jtxt'><div class='jt'>\"+esc(x.name)+\"</div><div class='ja'>\"+esc(x.artist)+\"</div></div><button class='jbtn' onclick=\\\"cmd('jam_queue','\"+u+\"')\\\">+ Queue</button><button class='jbtn acc' onclick=\\\"cmd('jam_play','\"+u+\"')\\\">Play</button></div>\";}).join('');}if(!busySl&&typeof d.volume==='number'){document.getElementById('vol').value=d.volume;document.getElementById('vol-v').textContent=d.volume+'%';}}).catch(()=>{});}"
            + "sync();setInterval(sync,1100);</script></body></html>";
    }
}
