"""Metacube Industries - lightweight Flask app for Vercel.
Serves the static frontend from /public and exposes POST /api/contact.
"""
import json
import os
import re
import smtplib
from email.message import EmailMessage
from pathlib import Path

from flask import Flask, jsonify, request, send_from_directory

BASE = Path(__file__).resolve().parent.parent
PUBLIC = BASE / "public"

app = Flask(__name__, static_folder=None)
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


@app.get("/")
def home():
    return send_from_directory(PUBLIC, "index.html")


@app.get("/healthz")
def health():
    return jsonify(status="ok")


@app.post("/api/contact")
def contact():
    data = request.get_json(silent=True) or request.form.to_dict()
    if data.get("website"):  # honeypot
        return jsonify(message="Thank you. Your message has been received."), 200

    f = {k: str(data.get(k, "")).strip()[:2000] for k in
         ("name", "company", "email", "phone", "subject", "message")}
    if not (f["name"] and f["subject"] and f["message"] and EMAIL_RE.match(f["email"])):
        return jsonify(message="Please complete name, a valid email, subject and message."), 400

    host, to = os.environ.get("SMTP_HOST"), os.environ.get("CONTACT_TO_EMAIL")
    if not (host and to):
        app.logger.warning("Contact enquiry (email delivery not configured): %s", json.dumps(f))
        return jsonify(message="Thank you. Your message has been received."), 200

    msg = EmailMessage()
    msg["Subject"] = f"[Metacube Website] {f['subject']}"
    msg["From"] = os.environ.get("SMTP_FROM", os.environ.get("SMTP_USER", to))
    msg["To"] = to
    msg["Reply-To"] = f["email"]
    msg.set_content("\n".join(f"{k.title()}: {v}" for k, v in f.items()))
    try:
        with smtplib.SMTP(host, int(os.environ.get("SMTP_PORT", "587")), timeout=10) as s:
            s.starttls()
            if os.environ.get("SMTP_USER"):
                s.login(os.environ["SMTP_USER"], os.environ.get("SMTP_PASSWORD", ""))
            s.send_message(msg)
    except Exception:  # noqa: BLE001
        app.logger.exception("SMTP delivery failed")
        return jsonify(message="We could not send your message right now. Please try again later."), 502
    return jsonify(message="Thank you. Your message has been sent."), 200


@app.get("/<path:path>")
def assets(path):
    target = (PUBLIC / path).resolve()
    if PUBLIC in target.parents and target.is_file():
        return send_from_directory(PUBLIC, path)
    return send_from_directory(PUBLIC, "index.html"), 404


if __name__ == "__main__":
    app.run(debug=True, port=5000)
