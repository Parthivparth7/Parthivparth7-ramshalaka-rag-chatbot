#!/usr/bin/env python
"""
Server runner with persistent execution
"""
import sys
import time

if __name__ == "__main__":
    try:
        from app import app
        print("[OK] Flask server running at http://localhost:5000")
        print(" * Running on http://127.0.0.1:5000")
        print(" * Press CTRL+C to quit")
        app.run(host="0.0.0.0", port=5000, debug=False, use_reloader=False, threaded=True)
    except KeyboardInterrupt:
        print("\n[STOP] Server stopped by user")
        sys.exit(0)
    except Exception as e:
        print(f"[ERROR] Error: {e}")
        import traceback
        traceback.print_exc()
        sys.exit(1)
