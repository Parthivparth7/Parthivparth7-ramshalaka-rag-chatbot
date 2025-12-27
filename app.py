from flask import Flask, request, jsonify, render_template, send_file
import uuid, io, os
from fpdf import FPDF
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
    data = request.json
    result = run_rag(data["thread_id"], int(data["ramshalaka_index"]))
    return jsonify({"result": result})

@app.route("/export-session", methods=["POST"])
def export_session():
    data = request.json
    messages = data["messages"]
    timestamp = data["timestamp"]

    pdf = FPDF()
    pdf.add_page()
    pdf.set_auto_page_break(True, 15)

    font_path = os.path.join(app.root_path, "static", "fonts", "DejaVuSans.ttf")
    pdf.add_font("DejaVu", "", font_path, uni=True)
    pdf.add_font("DejaVu", "B", font_path, uni=True)

    pdf.set_font("DejaVu", "B", 18)
    pdf.cell(0, 12, "श्रीरामशलाका", ln=True, align="C")
    pdf.set_font("DejaVu", "", 11)
    pdf.cell(0, 8, "Divine Wisdom Selection", ln=True, align="C")
    pdf.ln(8)

    for msg in messages:
        pdf.set_font("DejaVu", "B", 11)
        pdf.cell(0, 7, msg["role"].upper(), ln=True)
        pdf.set_font("DejaVu", "", 11)
        pdf.multi_cell(0, 7, msg["text"])
        pdf.ln(2)

    pdf_bytes = pdf.output(dest="S").encode("latin-1")
    buffer = io.BytesIO(pdf_bytes)

    return send_file(
        buffer,
        as_attachment=True,
        download_name=f"ramshalaka_session_{timestamp.replace(':','_')}.pdf",
        mimetype="application/pdf"
    )

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False)
