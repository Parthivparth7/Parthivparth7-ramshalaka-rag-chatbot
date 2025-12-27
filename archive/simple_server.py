#!/usr/bin/env python
import sys
import os

# Add the project to path
sys.path.insert(0, 'c:\\Users\\pc\\Desktop\\project-20251223T060559Z-3-001\\project')

# Set offline mode before imports
os.environ["HF_HUB_OFFLINE"] = "1"
os.environ["HF_DATASETS_OFFLINE"] = "1"
os.environ["TRANSFORMERS_OFFLINE"] = "1"

try:
    print("[INIT] Importing Flask...")
    from flask import Flask
    print("[INIT] Flask imported successfully")
    
    print("[INIT] Creating app...")
    app = Flask(__name__, static_folder="static", template_folder="templates")
    print("[INIT] App created successfully")
    
    print("[INIT] Defining routes...")
    @app.route("/")
    def home():
        from flask import render_template
        return render_template("index.html")
    
    @app.route("/health")
    def health():
        from flask import jsonify
        return jsonify({"status": "ok"})
    
    print("[INIT] Routes defined")
    print("[INIT] Starting server...")
    
    app.run(host="0.0.0.0", port=5000, debug=False, use_reloader=False, threaded=True)
    
except KeyboardInterrupt:
    print("[STOP] Server stopped")
except Exception as e:
    print(f"[ERROR] {e}")
    import traceback
    traceback.print_exc()
