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
        String wifiOrEth = null, hotspot = null, fallback = null;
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
            + "<title>StandBy Remote</title><style>"
            + ":root{--acc:#C7A7FF;--ice:#A8D8FF;--txt:#F6F7FB;--mut:#8D94A8;}"
            + "*{box-sizing:border-box;-webkit-tap-highlight-color:transparent;}"
            + "body{margin:0;padding:18px 16px 46px;background:radial-gradient(circle at 20% 0%,rgba(199,167,255,.12),transparent 42%),#050609;color:var(--txt);font-family:-apple-system,BlinkMacSystemFont,'Inter',system-ui,sans-serif;max-width:480px;margin-inline:auto;}"
            + ".hdr{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;padding:0 4px;}"
            + ".brand{font-size:11px;letter-spacing:.26em;font-weight:700;color:rgba(255,255,255,.8);}"
            + ".stat-chip{font-size:11px;padding:4px 10px;border-radius:999px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);color:var(--ice);}"
            + ".hero{background:linear-gradient(155deg,rgba(26,29,40,.92),rgba(11,12,18,.96));border:1px solid rgba(255,255,255,.12);border-radius:28px;padding:18px;margin-bottom:14px;box-shadow:0 20px 44px rgba(0,0,0,.65),inset 0 1px 0 rgba(255,255,255,.14);}"
            + ".now{display:flex;align-items:center;gap:14px;}"
            + ".art-box{width:62px;height:62px;border-radius:16px;background:linear-gradient(135deg,#25203b,#121824);border:1px solid rgba(255,255,255,.14);display:flex;align-items:center;justify-content:center;overflow:hidden;flex-shrink:0;}"
            + ".art-box img{width:100%;height:100%;object-fit:cover;display:none;}"
            + ".art-box.has img{display:block;} .art-box.has svg{display:none;}"
            + ".nt{font-size:16px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}"
            + ".na{font-size:12.5px;color:var(--mut);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}"
            + ".meta{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;font-size:11px;color:var(--acc);}"
            + ".lyr{margin-top:12px;padding:10px 12px;border-radius:14px;background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.08);text-align:center;display:none;}"
            + ".lc{font-size:13px;font-weight:600;color:#fff;} .ln{font-size:11px;color:var(--mut);margin-top:3px;}"
            + ".tr-row{display:flex;align-items:center;justify-content:center;gap:14px;margin-top:16px;}"
            + ".ibtn{width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);color:#fff;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;}"
            + ".ibtn.play{width:58px;height:58px;background:linear-gradient(135deg,rgba(199,167,255,.4),rgba(117,230,247,.25));border-color:rgba(199,167,255,.65);}"
            + ".ibtn.on{border-color:var(--acc);color:var(--acc);background:rgba(199,167,255,.16);}"
            + ".ibtn svg,.pbtn svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;}"
            + ".ibtn.play svg{width:22px;height:22px;fill:currentColor;stroke:none;}"
            + ".sec{background:rgba(18,20,28,.86);border:1px solid rgba(255,255,255,.1);border-radius:22px;padding:15px;margin-bottom:12px;}"
            + ".sttl{font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:var(--mut);margin-bottom:10px;font-weight:700;}"
            + ".grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;}"
            + ".pbtn{display:flex;align-items:center;justify-content:center;gap:6px;padding:10px 8px;border-radius:14px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.04);color:#eef0f8;font-size:12px;font-weight:600;cursor:pointer;}"
            + ".pbtn.acc{background:rgba(199,167,255,.22);border-color:rgba(199,167,255,.48);}"
            + ".pbtn.on{border-color:var(--ice);color:var(--ice);}"
            + ".sl{display:flex;align-items:center;gap:10px;margin-top:11px;font-size:12px;color:#cfd4e4;}"
            + ".sl span:first-child{width:70px;color:var(--mut);}"
            + "input[type=range]{flex:1;accent-color:var(--acc);}"
            + "input[type=text]{width:100%;padding:11px 14px;border-radius:14px;border:1px solid rgba(255,255,255,.14);background:rgba(0,0,0,.45);color:#fff;font-size:13px;outline:none;margin-bottom:8px;}"
            + "#toast{position:fixed;bottom:14px;left:50%;transform:translateX(-50%);padding:8px 16px;border-radius:999px;background:rgba(20,22,30,.96);border:1px solid rgba(199,167,255,.45);font-size:12px;color:#fff;opacity:0;transition:opacity .2s;pointer-events:none;}"
            + "#toast.show{opacity:1;}"
            + "</style></head><body>"
            + "<div class='hdr'><span class='brand'>STANDBY · REMOTE</span><span class='stat-chip' id='batt'>--%</span></div>"
            + "<div class='hero'><div class='now'><div class='art-box' id='art-box'><img id='t-img' alt=''/><svg viewBox='0 0 24 24' width='24' height='24' stroke='#C7A7FF' fill='none' stroke-width='1.8'><path d='M9 18V5l12-2v13'/><circle cx='6' cy='18' r='3'/><circle cx='18' cy='16' r='3'/></svg></div>"
            + "<div style='min-width:0;flex:1;'><div class='nt' id='t-title'>Connecting...</div><div class='na' id='t-art'>StandBy Hub</div><div class='meta'><span id='m-ws'>Layout</span><span>·</span><span id='m-pomo'>25:00</span></div></div></div>"
            + "<div class='lyr' id='lyr-wrap'><div class='lc' id='lyr-cur'></div><div class='ln' id='lyr-nxt'></div></div>"
            + "<div class='tr-row'>"
            + "<button class='ibtn' id='shuf-btn' onclick=\"cmd('shuffle')\"><svg viewBox='0 0 24 24'><polyline points='16 3 21 3 21 8'/><line x1='4' y1='20' x2='21' y2='3'/><polyline points='21 16 21 21 16 21'/><line x1='15' y1='15' x2='21' y2='21'/><line x1='4' y1='4' x2='9' y2='9'/></svg></button>"
            + "<button class='ibtn' onclick=\"cmd('prev')\"><svg viewBox='0 0 24 24'><line x1='6' y1='6' x2='6' y2='18'/><polygon points='18,6 9,12 18,18' fill='currentColor' stroke='none'/></svg></button>"
            + "<button class='ibtn play' id='pp-btn' onclick=\"cmd('playpause')\"><svg viewBox='0 0 24 24'><polygon points='7,5 20,12 7,19'/></svg></button>"
            + "<button class='ibtn' onclick=\"cmd('next')\"><svg viewBox='0 0 24 24'><line x1='18' y1='6' x2='18' y2='18'/><polygon points='6,6 15,12 6,18' fill='currentColor' stroke='none'/></svg></button>"
            + "<button class='ibtn' id='lk-btn' onclick=\"cmd('like')\"><svg viewBox='0 0 24 24'><path d='M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.3l7.8-7.8 1-1.1a5.5 5.5 0 0 0 0-7.8z'/></svg></button>"
            + "</div>"
            + "<div class='sl'><span>Volume</span><input id='vol' type='range' min='0' max='100' value='60' oninput=\"deb('volume',this.value)\"/><span id='vol-v'>60%</span></div>"
            + "<div class='sl'><span>Screen</span><input id='br' type='range' min='5' max='100' value='70' oninput=\"deb('brightness',this.value)\"/><span id='br-v'>70%</span></div></div>"
            + "<div class='sec'><div class='sttl'>Screens &amp; Layouts</div><div class='grid'>"
            + "<button class='pbtn' onclick=\"cmd('nav','music')\">Player</button><button class='pbtn' onclick=\"cmd('nav','spotify')\">Spotify</button><button class='pbtn' onclick=\"cmd('nav','clock')\">Clock</button>"
            + "<button class='pbtn' onclick=\"cmd('nav','stopwatch')\">Stopwatch</button><button class='pbtn' onclick=\"cmd('nav','pomodoro')\">Focus</button><button class='pbtn' onclick=\"cmd('nav','history')\">History</button>"
            + "<button class='pbtn acc' onclick=\"cmd('next_layout')\">Next Mode</button><button class='pbtn' onclick=\"cmd('next_music_layout')\">Music Face</button><button class='pbtn' onclick=\"cmd('next_clock_layout')\">Clock Face</button>"
            + "</div></div>"
            + "<div class='sec'><div class='sttl'>Focus, Island &amp; Room</div><div class='grid'>"
            + "<button class='pbtn acc' onclick=\"cmd('pomo_toggle')\">Focus Play</button><button class='pbtn' onclick=\"cmd('sw_toggle')\">Timer Play</button><button class='pbtn' onclick=\"cmd('sw_lap')\">Timer Lap</button>"
            + "<button id='dim-btn' class='pbtn' onclick=\"cmd('toggle_aod')\">Night Dim</button><button id='rain-btn' class='pbtn' onclick=\"cmd('toggle_rain')\">Rain Mix</button><button class='pbtn' onclick=\"cmd('wake_island')\">Island</button>"
            + "</div><div class='grid' style='margin-top:8px;'><button class='pbtn' onclick=\"cmd('lyrics')\">Lyrics</button><button class='pbtn' onclick=\"cmd('repeat')\">Repeat</button><button class='pbtn' onclick=\"cmd('undo')\">Undo</button></div></div>"
            + "<div class='sec'><div class='sttl'>Sticky Note</div><input type='text' id='note' placeholder='Pin a quick reminder to your Island...'/><div class='grid' style='grid-template-columns:1fr 1fr;'><button class='pbtn acc' onclick=\"cmd('sticky',document.getElementById('note').value)\">Pin Note</button><button class='pbtn' onclick=\"cmd('sticky','')\">Clear</button></div></div>"
            + "<div id='toast'></div>"
            + "<script>var tm=null,tEl=document.getElementById('toast'),busy=false,lastArt='';"
            + "var icPlay=\"<svg viewBox='0 0 24 24'><polygon points='7,5 20,12 7,19'/></svg>\",icPause=\"<svg viewBox='0 0 24 24'><rect x='6' y='5' width='4' height='14' rx='1.5'/><rect x='14' y='5' width='4' height='14' rx='1.5'/></svg>\";"
            + "function toast(m){tEl.textContent=m;tEl.classList.add('show');clearTimeout(tm);tm=setTimeout(()=>tEl.classList.remove('show'),1500);}"
            + "function cmd(a,p=''){fetch('/api/cmd',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:a,payload:String(p)})}).then(()=>{toast('Done');setTimeout(sync,160);}).catch(()=>toast('Offline'));}"
            + "var dbs={};function deb(a,v){busy=true;document.getElementById(a==='volume'?'vol-v':'br-v').textContent=v+'%';clearTimeout(dbs[a]);dbs[a]=setTimeout(()=>{busy=false;cmd(a,v);},130);}"
            + "function sync(){fetch('/api/state').then(r=>r.json()).then(d=>{if(!d||!d.title)return;document.getElementById('t-title').textContent=d.title;document.getElementById('t-art').textContent=d.artist||'StandBy';var ab=document.getElementById('art-box'),im=document.getElementById('t-img');if(d.artwork){if(d.artwork!==lastArt){lastArt=d.artwork;im.src=d.artwork;}ab.classList.add('has');}else{ab.classList.remove('has');}document.getElementById('pp-btn').innerHTML=d.isPlaying?icPause:icPlay;document.getElementById('batt').textContent=(d.battery||100)+'%';document.getElementById('m-ws').textContent=d.workspace||'Original';document.getElementById('m-pomo').textContent=(d.pomoPhase||'FOCUS')+' '+(d.pomoTime||'25:00');document.getElementById('shuf-btn').classList.toggle('on',!!d.shuffle);document.getElementById('lk-btn').classList.toggle('on',!!d.liked);document.getElementById('dim-btn').classList.toggle('on',!!d.aod);document.getElementById('rain-btn').classList.toggle('on',!!d.rain);var lw=document.getElementById('lyr-wrap');if(d.lyricCur){lw.style.display='block';document.getElementById('lyr-cur').textContent=d.lyricCur;document.getElementById('lyr-nxt').textContent=d.lyricNext||'';}else{lw.style.display='none';}if(!busy&&typeof d.volume==='number'){document.getElementById('vol').value=d.volume;document.getElementById('vol-v').textContent=d.volume+'%';}}).catch(()=>{});}"
            + "sync();setInterval(sync,1100);</script></body></html>";
    }
}
