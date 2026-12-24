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
            + "<title>StandBy Live Co-Pilot</title><style>"
            + ":root{--acc:#C7A7FF;--ice:#A8D8FF;}"
            + "*{box-sizing:border-box;-webkit-tap-highlight-color:transparent;}"
            + "body{margin:0;padding:18px 16px 48px;background:radial-gradient(circle at 18% 8%,rgba(140,180,255,.16),transparent 45%),radial-gradient(circle at 88% 85%,rgba(199,167,255,.14),transparent 45%),#06070c;color:#f6f7fb;font-family:-apple-system,BlinkMacSystemFont,'SF Pro Display',system-ui,sans-serif;max-width:520px;margin-inline:auto;}"
            + ".top{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;padding:0 4px;}"
            + ".brand{font-size:12px;letter-spacing:.22em;font-weight:700;color:#fff;opacity:.9;}"
            + ".pill{font-size:11px;padding:5px 11px;border-radius:999px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.22);color:#eef2ff;backdrop-filter:blur(20px);}"
            + ".card{background:linear-gradient(155deg,rgba(255,255,255,.12),rgba(255,255,255,.04));backdrop-filter:blur(26px);-webkit-backdrop-filter:blur(26px);border:1px solid rgba(255,255,255,.2);box-shadow:inset 0 1px 0 rgba(255,255,255,.32),0 18px 42px rgba(0,0,0,.6);border-radius:26px;padding:16px;margin-bottom:13px;}"
            + ".now{display:flex;align-items:center;gap:12px;}"
            + ".art{width:58px;height:58px;border-radius:16px;object-fit:cover;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.28);flex-shrink:0;}"
            + ".ntitle{font-size:15.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}"
            + ".nart{font-size:12px;color:rgba(255,255,255,.7);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}"
            + ".lyrics-box{margin-top:12px;padding:10px 12px;border-radius:16px;background:rgba(0,0,0,.32);border:1px solid rgba(255,255,255,.1);text-align:center;}"
            + ".lyr-cur{font-size:13.5px;font-weight:600;color:#fff;line-height:1.35;}"
            + ".lyr-nxt{font-size:11.5px;color:rgba(255,255,255,.45);margin-top:4px;}"
            + ".meta{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;font-size:11px;color:var(--ice);}"
            + "h2{margin:0 0 10px;font-size:10.5px;letter-spacing:.18em;text-transform:uppercase;color:rgba(255,255,255,.65);}"
            + ".row{display:flex;gap:8px;flex-wrap:wrap;}"
            + ".grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;}"
            + "button{flex:1;min-width:74px;padding:11px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:#fff;font-size:12.5px;font-weight:600;cursor:pointer;box-shadow:inset 0 1px 0 rgba(255,255,255,.22);transition:transform .14s,background .2s;}"
            + "button:active{transform:scale(.94);}"
            + "button.acc{background:rgba(255,255,255,.22);border-color:rgba(255,255,255,.45);color:#fff;}"
            + "button.on{background:rgba(168,216,255,.28);border-color:#A8D8FF;}"
            + ".slrow{display:flex;align-items:center;gap:10px;margin-top:11px;font-size:12px;color:rgba(255,255,255,.85);}"
            + ".slrow span:first-child{width:84px;}"
            + "input[type=range]{flex:1;accent-color:#FFFFFF;}"
            + "input[type=text]{width:100%;padding:11px 14px;border-radius:16px;border:1px solid rgba(255,255,255,.2);background:rgba(0,0,0,.35);color:#fff;font-size:13px;outline:none;margin-bottom:8px;}"
            + "#st{position:fixed;bottom:14px;left:50%;transform:translateX(-50%);padding:8px 18px;border-radius:999px;background:rgba(24,26,36,.95);border:1px solid rgba(255,255,255,.28);font-size:12px;color:#fff;opacity:0;transition:opacity .25s;pointer-events:none;}"
            + "#st.show{opacity:1;}"
            + "</style></head><body>"
            + "<div class='top'><span class='brand'>STANDBY · CO-PILOT</span><span class='pill' id='batt'>--%</span></div>"
            + "<div class='card'><div class='now'><img class='art' id='t-img' src='' alt=''/><div style='min-width:0;flex:1;'><div class='ntitle' id='t-title'>Connecting...</div><div class='nart' id='t-art'>StandBy Spatial Hub</div></div></div>"
            + "<div class='lyrics-box' id='lyr-wrap' style='display:none;'><div class='lyr-cur' id='lyr-cur'></div><div class='lyr-nxt' id='lyr-nxt'></div></div>"
            + "<div class='meta'><span id='m-ws'>Mode: --</span><span>·</span><span id='m-env'>Env: --</span><span>·</span><span id='m-pomo'>Focus: 25:00</span></div></div>"
            + "<div class='card'><h2>Privacy, Spatial &amp; Quick Undo</h2><div class='row'>"
            + "<button id='priv-btn' onclick=\"cmd('toggle_privacy')\">Frost Privacy</button><button class='acc' onclick=\"cmd('toggle_orbs')\">Orb Launcher</button><button onclick=\"cmd('undo')\">Undo Last</button>"
            + "</div><div class='row' style='margin-top:8px;'>"
            + "<button onclick=\"cmd('swap_focus')\">Swap Focus</button><button onclick=\"cmd('next_env')\">Next World</button><button onclick=\"cmd('wake_island')\">Wake Island</button>"
            + "</div><div class='slrow'><span>Immersion</span><input id='imm' type='range' min='0' max='100' value='78' oninput=\"deb('immersion',this.value)\"/><span id='imm-v'>78%</span></div></div>"
            + "<div class='card'><h2>Music &amp; Display</h2><div class='row'>"
            + "<button onclick=\"cmd('prev')\">Prev</button><button class='acc' id='pp-btn' onclick=\"cmd('playpause')\">Play / Pause</button><button onclick=\"cmd('next')\">Next</button>"
            + "</div><div class='row' style='margin-top:8px;'>"
            + "<button id='shuf-btn' onclick=\"cmd('shuffle')\">Shuffle</button><button id='rep-btn' onclick=\"cmd('repeat')\">Repeat</button><button id='lk-btn' onclick=\"cmd('like')\">Like ♥</button><button onclick=\"cmd('lyrics')\">Lyrics</button>"
            + "</div><div class='slrow'><span>Volume</span><input id='vol' type='range' min='0' max='100' value='60' oninput=\"deb('volume',this.value)\"/><span id='vol-v'>60%</span></div>"
            + "<div class='slrow'><span>Brightness</span><input id='br' type='range' min='5' max='100' value='70' oninput=\"deb('brightness',this.value)\"/><span id='br-v'>70%</span></div></div>"
            + "<div class='card'><h2>Screens &amp; Animated Layouts</h2><div class='grid3'>"
            + "<button onclick=\"cmd('nav','music')\">Player</button><button onclick=\"cmd('nav','spotify')\">Spotify</button><button onclick=\"cmd('nav','clock')\">Clock</button>"
            + "<button onclick=\"cmd('nav','stopwatch')\">Stopwatch</button><button onclick=\"cmd('nav','pomodoro')\">Pomodoro</button><button onclick=\"cmd('nav','history')\">History</button>"
            + "</div><div class='row' style='margin-top:8px;'>"
            + "<button class='acc' onclick=\"cmd('next_layout')\">Next UI Mode ✦</button><button onclick=\"cmd('next_music_layout')\">Music Style</button><button onclick=\"cmd('next_clock_layout')\">Clock Face</button>"
            + "</div></div>"
            + "<div class='card'><h2>Focus, Timer &amp; Room</h2><div class='row'>"
            + "<button class='acc' onclick=\"cmd('pomo_toggle')\">Focus Play/Pause</button><button onclick=\"cmd('pomo_reset')\">Focus Reset</button><button onclick=\"cmd('sw_toggle')\">SW Start/Pause</button><button onclick=\"cmd('sw_lap')\">Lap</button>"
            + "</div><div class='row' style='margin-top:8px;'>"
            + "<button id='dim-btn' onclick=\"cmd('toggle_aod')\">Frost Dim</button><button id='rain-btn' onclick=\"cmd('toggle_rain')\">Rain Mix</button>"
            + "</div></div>"
            + "<div class='card'><h2>Desk Sticky Note</h2>"
            + "<input type='text' id='note' placeholder='Write a reminder for your Island &amp; Desk...'/>"
            + "<div class='row'><button class='acc' onclick=\"cmd('sticky',document.getElementById('note').value)\">Pin Note</button><button onclick=\"cmd('sticky','')\">Clear Note</button></div></div>"
            + "<div id='st'></div>"
            + "<script>var tm=null,stEl=document.getElementById('st'),busySl=false,lastArt='';"
            + "function toast(m){stEl.textContent=m;stEl.classList.add('show');clearTimeout(tm);tm=setTimeout(()=>stEl.classList.remove('show'),1700);}"
            + "function cmd(a,p=''){fetch('/api/cmd',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:a,payload:String(p)})}).then(()=>{toast('Sent: '+a.replace(/_/g,' '));setTimeout(sync,180);}).catch(()=>toast('Connection lost'));}"
            + "var dbs={};function deb(a,v){busySl=true;var lbl=a==='volume'?'vol-v':(a==='immersion'?'imm-v':'br-v');document.getElementById(lbl).textContent=v+'%';clearTimeout(dbs[a]);dbs[a]=setTimeout(()=>{busySl=false;cmd(a,v);},130);}"
            + "function sync(){fetch('/api/state').then(r=>r.json()).then(d=>{if(!d||!d.title)return;document.getElementById('t-title').textContent=d.title;document.getElementById('t-art').textContent=d.artist||'StandBy';if(d.artwork&&d.artwork!==lastArt){lastArt=d.artwork;document.getElementById('t-img').src=d.artwork;}document.getElementById('pp-btn').textContent=d.isPlaying?'Pause ❚❚':'Play ▶';document.getElementById('batt').textContent=(d.battery||100)+'%'+(d.charging?' ⚡':'');document.getElementById('m-ws').textContent='Mode: '+(d.workspace||'visionOS');document.getElementById('m-env').textContent='Env: '+(d.environment||'Classic');document.getElementById('m-pomo').textContent=(d.pomoPhase||'FOCUS')+': '+(d.pomoTime||'25:00');document.getElementById('shuf-btn').classList.toggle('on',!!d.shuffle);document.getElementById('lk-btn').classList.toggle('on',!!d.liked);document.getElementById('dim-btn').classList.toggle('on',!!d.aod);document.getElementById('rain-btn').classList.toggle('on',!!d.rain);document.getElementById('priv-btn').classList.toggle('on',!!d.privacy);var lw=document.getElementById('lyr-wrap');if(d.lyricCur){lw.style.display='block';document.getElementById('lyr-cur').textContent=d.lyricCur;document.getElementById('lyr-nxt').textContent=d.lyricNext||'';}else{lw.style.display='none';}if(!busySl){if(typeof d.volume==='number'){document.getElementById('vol').value=d.volume;document.getElementById('vol-v').textContent=d.volume+'%';}if(typeof d.immersion==='number'){document.getElementById('imm').value=d.immersion;document.getElementById('imm-v').textContent=d.immersion+'%';}}}).catch(()=>{});}"
            + "sync();setInterval(sync,1100);</script></body></html>";
    }
}
