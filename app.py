"""
Abhishek Mohanan — 3D Hair Artist Portfolio
Lightweight Flask app (single page). Built to deploy free on Render.com.
"""
from flask import Flask, render_template, send_from_directory

app = Flask(__name__, static_folder="static", template_folder="templates")


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/resume")
def resume():
    """Direct download link for the resume PDF."""
    return send_from_directory(
        "static/resume",
        "Abhishek_Mohanan_Resume.pdf",
        as_attachment=True,
    )


if __name__ == "__main__":
    # Render sets PORT via env var; default to 5000 for local dev.
    import os
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=False)
