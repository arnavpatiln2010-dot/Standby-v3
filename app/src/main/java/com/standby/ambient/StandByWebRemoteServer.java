package com.standby.ambient;

import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.Inet4Address;
import java.net.InetAddress;
import java.net.NetworkInterface;
import java.net.ServerSocket;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.util.Collections;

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
                serverSocket = new ServerSocket(port);
                while (running && serverSocket != null && !serverSocket.isClosed()) {
                    try {
                        Socket client = serverSocket.accept();
                        handleClient(client);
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
        try {
            for (NetworkInterface nif : Collections.list(NetworkInterface.getNetworkInterfaces())) {
                if (!nif.isUp() || nif.isLoopback()) continue;
                for (InetAddress addr : Collections.list(nif.getInetAddresses())) {
                    if (addr instanceof Inet4Address && !addr.isLoopbackAddress()) {
                        return addr.getHostAddress();
                    }
                }
            }
        } catch (Exception ignored) {}
        return null;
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
        String headers = "HTTP/1.1 " + status + "\r\nContent-Type: " + mime + "\r\nContent-Length: " + bytes.length + "\r\nAccess-Control-Allow-Origin: *\r\nConnection: close\r\n\r\n";
        out.write(headers.getBytes(StandardCharsets.UTF_8));
        out.write(bytes);
        out.flush();
    }

    private String buildRemoteHtml() {
        return "<!DOCTYPE html><html><head><meta name='viewport' content='width=device-width,initial-scale=1'>"
            + "<title>StandBy Web Remote</title><style>"
            + "body{margin:0;padding:20px;background:#0a0a0f;color:#fff;font-family:system-ui,sans-serif;max-width:520px;margin:auto;}"
            + ".card{background:#14151e;border:1px solid rgba(255,255,255,0.12);border-radius:18px;padding:16px;margin-bottom:14px;}"
            + "h2{margin:0 0 10px;font-size:16px;color:#C7A7FF;} .row{display:flex;gap:8px;flex-wrap:wrap;}"
            + "button{flex:1;min-width:90px;padding:11px;border-radius:12px;border:1px solid rgba(255,255,255,0.16);background:#1f2130;color:#fff;font-weight:600;cursor:pointer;}"
            + "button.acc{background:#6e50b8;border-color:#C7A7FF;} input,textarea{width:100%;box-sizing:border-box;padding:10px;border-radius:12px;border:1px solid rgba(255,255,255,0.16);background:#0c0d14;color:#fff;margin-bottom:8px;}"
            + "</style></head><body>"
            + "<div class='card'><h2>StandBy Playback</h2><div class='row'>"
            + "<button onclick=\"cmd('prev')\">Prev</button><button class='acc' onclick=\"cmd('playpause')\">Play / Pause</button><button onclick=\"cmd('next')\">Next</button>"
            + "</div><div class='row' style='margin-top:8px;'>"
            + "<button onclick=\"cmd('dim_toggle')\">OLED Dim</button><button onclick=\"cmd('pomo_toggle')\">Pomodoro</button><button onclick=\"cmd('next_layout')\">Next Layout</button>"
            + "</div></div>"
            + "<div class='card'><h2>Beam Sticky Note to Desk</h2>"
            + "<input id='note' placeholder='Write a desk reminder...'/>"
            + "<button class='acc' onclick=\"cmd('sticky', document.getElementById('note').value)\">Show on StandBy</button></div>"
            + "<div class='card'><h2>Add Study Flashcard</h2>"
            + "<input id='fq' placeholder='Question / Term'/><input id='fa' placeholder='Answer / Formula'/>"
            + "<button class='acc' onclick=\"addCard()\">Push Flashcard</button></div>"
            + "<script>function cmd(a,p=''){fetch('/api/cmd',{method:'POST',body:JSON.stringify({action:a,payload:p})});}"
            + "function addCard(){var q=document.getElementById('fq').value,a=document.getElementById('fa').value;if(q)cmd('flashcard',q+'::'+a);}</script></body></html>";
    }
}
