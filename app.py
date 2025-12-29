from flask import Flask, request, jsonify, render_template
import uuid
from ram43_fixed import run_rag

app = Flask(__name__)

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/init")
def init_session():
    return jsonify({"thread_id": str(uuid.uuid4())})

@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json(force=True)
    result = run_rag(data["thread_id"], int(data["ramshalaka_index"]))
    return jsonify({"result": result})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
