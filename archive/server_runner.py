#!/usr/bin/env python
"""
Minimal Flask server runner
"""
import sys
import os
import signal
import time

# Set offline mode FIRST
os.environ["HF_HUB_OFFLINE"] = "1"
os.environ["HF_DATASETS_OFFLINE"] = "1"
os.environ["TRANSFORMERS_OFFLINE"] = "1"

print("[INIT] Starting Flask server setup...")

from flask import Flask, jsonify
from werkzeug.serving import make_server
import threading

print("[INIT] Creating Flask app...")
app = Flask(__name__, static_folder="static", template_folder="templates")

@app.route("/health")
def health():
    return jsonify({"status": "ok", "message": "Server is running"})

@app.route("/")
def index():
    from flask import render_template
    return render_template("index.html")

print("[INIT] Flask app created. Starting server...")

# Create server in a thread
server = make_server("0.0.0.0", 5000, app, threaded=True)
print("[OK] Server created on http://0.0.0.0:5000")

server_thread = threading.Thread(target=server.serve_forever)
server_thread.daemon = False
server_thread.start()

print("[OK] Server thread started")
print("[OK] Flask server running at http://localhost:5000")
print("[OK] Press CTRL+C to quit")

try:
    # Keep the main thread alive
    while True:
        time.sleep(1)
except KeyboardInterrupt:
    print("\n[STOP] Shutting down...")
    server.shutdown()
    print("[OK] Server stopped")
