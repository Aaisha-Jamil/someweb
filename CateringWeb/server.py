import http.server
import socketserver
import os

PORT = 8080

class CustomHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        # Handle /admin9 route by serving index.html cleanly
        if self.path == '/admin9' or self.path == '/admin9/':
            self.path = '/index.html'
        return super().do_GET()

if __name__ == '__main__':
    # Allow port reuse
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("", PORT), CustomHTTPRequestHandler) as httpd:
        print(f"Friends Catering Web App serving on http://localhost:{PORT}")
        httpd.serve_forever()
