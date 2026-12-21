package com.standby.ambient;

import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.InputStreamReader;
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

    public StandByWebRemoteServer(RemoteCommandCallback callback) {
        this.callback = callback;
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
        String ip = getLocalIpv4();
        return ip != null ? ("http://" + ip + ":" + port) : "";
    }

    private String getLocalIpv4() {
        String fallback = null;
        try {
            List<NetworkInterface> ifaces = Collections.list(NetworkInterface.getNetworkInterfaces());
            for (NetworkInterface nif : ifaces) {
                if (!nif.isUp() || nif.isLoopback()) continue;
                String name = nif.getName() != null ? nif.getName().toLowerCase() : "";
                if (name.startsWith("rmnet") || name.startsWith("tun") || name.startsWith("p2p")) continue;
                for (InetAddress addr : Collections.list(nif.getInetAddresses())) {
                    if (addr instanceof Inet4Address && !addr.isLoopbackAddress()) {
                        String host = addr.getHostAddress();
                        if (name.startsWith("wlan") || name.startsWith("eth")) return host;
                        if (fallback == null) fallback = host;
                    }
                }
            }
        } catch (Exception ignored) {}
        return fallback;
    }

    private void handleClient(Socket socket) {
        try (Socket s = socket) {
            BufferedReader in = new BufferedReader(new InputStreamReader(s.getInputStream(), StandardCharsets.UTF_8));
            String reqLine = in.readLine();
            if (reqLine == null) return;

            int contentLength = 0;
            String line;
            while ((line = in.readLine()) != null && !line.isEmpty()) {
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
            if (reqLine.startsWith("POST /api/cmd")) {
                char[] buf = new char[Math.min(contentLength, 8192)];
                int read = 0;
                while (read < buf.length) {
                    int r = in.read(buf, read, buf.length - read);
                    if (r < 0) break;
                    read += r;
                }
                String body = new String(buf, 0, read);
                try {
                    JSONObject obj = new JSONObject(body);
                    String action = obj.optString("action", "");
                    String payload = obj.optString("payload", "");
                    if (callback != null && !action.isEmpty()) callback.onRemoteCommand(action, payload);
                } catch (Exception ignored) {}
                sendResponse(s.getOutputStream(), "200 OK", "application/json", "{\"ok\":true}");
            } else {
                sendResponse(s.getOutputStream(), "200 OK", "text/html; charset=utf-8", buildRemoteHtml());
            }
        } catch (Exception ignored) {}
    }

    private void sendResponse(OutputStream out, String status, String mime, String body) throws Exception {
        byte[] bytes = body.getBytes(StandardCharsets.UTF_8);
        String headers = "HTTP/1.1 " + status + "\r\nContent-Type: " + mime + "\r\nContent-Length: " + bytes.length
                + "\r\nAccess-Control-Allow-Origin: *\r\nAccess-Control-Allow-Methods: GET, POST, OPTIONS\r\nAccess-Control-Allow-Headers: Content-Type\r\nConnection: close\r\n\r\n";
        out.write(headers.getBytes(StandardCharsets.UTF_8));
        out.write(bytes);
        out.flush();
    }

    private String buildRemoteHtml() {
        return "<!DOCTYPE html><html><head><meta name='viewport' content='width=device-width,initial-scale=1'>"
            + "<title>StandBy Remote</title><style>"
            + "body{margin:0;padding:22px;background:#08090c;color:#f4f5fa;font-family:system-ui,sans-serif;max-width:500px;margin:auto;}"
            + ".card{background:linear-gradient(155deg,#171821,#0f1016);border:1px solid rgba(255,255,255,0.12);box-shadow:inset 0 1px 0 rgba(255,255,255,0.14),0 18px 40px #000;border-radius:20px;padding:18px;margin-bottom:14px;}"
            + "h2{margin:0 0 12px;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:#C7A7FF;} .row{display:flex;gap:8px;flex-wrap:wrap;}"
            + "button{flex:1;min-width:90px;padding:12px;border-radius:12px;border:1px solid rgba(255,255,255,0.15);background:#1b1d28;color:#fff;font-weight:600;cursor:pointer;}"
            + "button.acc{background:linear-gradient(135deg,#7c5ce0,#4f7ce8);border-color:rgba(199,167,255,0.55);} input{width:100%;box-sizing:border-box;padding:11px;border-radius:12px;border:1px solid rgba(255,255,255,0.14);background:#0b0c12;color:#fff;margin-bottom:8px;}"
            + "#st{font-size:12px;color:#4ADE80;text-align:center;min-height:18px;margin-top:6px;}"
            + "</style></head><body>"
            + "<div class='card'><h2>Playback</h2><div class='row'>"
            + "<button onclick=\"cmd('prev')\">Previous</button><button class='acc' onclick=\"cmd('playpause')\">Play / Pause</button><button onclick=\"cmd('next')\">Next</button>"
            + "</div><div class='row' style='margin-top:8px;'>"
            + "<button onclick=\"cmd('pomo_toggle')\">Pomodoro</button><button onclick=\"cmd('next_layout')\">Next Layout</button>"
            + "</div></div>"
            + "<div class='card'><h2>Desk Note</h2>"
            + "<input id='note' placeholder='Write a note for your tablet...'/>"
            + "<button class='acc' onclick=\"cmd('sticky', document.getElementById('note').value)\">Send to Island</button></div>"
            + "<div class='card'><h2>Study Flashcard</h2>"
            + "<input id='fq' placeholder='Question / Term'/><input id='fa' placeholder='Answer / Formula'/>"
            + "<button class='acc' onclick=\"addCard()\">Add Card</button></div>"
            + "<div id='st'></div>"
            + "<script>function cmd(a,p=''){fetch('/api/cmd',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:a,payload:p})}).then(()=>{document.getElementById('st').textContent='Sent: '+a;setTimeout(()=>document.getElementById('st').textContent='',1800);}).catch(()=>{document.getElementById('st').textContent='Connection failed';});}"
            + "function addCard(){var q=document.getElementById('fq').value,a=document.getElementById('fa').value;if(q)cmd('flashcard',q+'::'+a);}</script></body></html>";
    }
}
