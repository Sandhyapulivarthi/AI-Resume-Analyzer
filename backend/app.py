from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
from fpdf import FPDF

import requests

from parser import extract_text
from ats import calculate_ats_score
from jd_extractor import extract_keywords

from auth import auth
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)

CORS(app)

# Register Authentication Routes
app.register_blueprint(auth)


# PDF Generator Function
def generate_pdf(score, matched, missing, suggestions):

    pdf = FPDF()

    pdf.add_page()

    pdf.set_font("Arial", size=14)

    pdf.cell(200, 10, txt="AI Resume Analyzer Report", ln=True)

    pdf.ln(10)

    pdf.cell(200, 10, txt=f"ATS Score: {score}%", ln=True)

    pdf.ln(5)

    pdf.multi_cell(
        0,
        10,
        txt=f"Matched Skills: {', '.join(matched)}"
    )

    pdf.ln(5)

    pdf.multi_cell(
        0,
        10,
        txt=f"Missing Skills: {', '.join(missing)}"
    )

    pdf.ln(5)

    pdf.multi_cell(
        0,
        10,
        txt=f"AI Suggestions:\n{suggestions}"
    )

    pdf.output("report.pdf")


@app.route("/")
def home():
    return "Resume Analyzer Backend Running"


# PDF Download Route
@app.route("/report.pdf")
def download_report():

    return send_file(
        "report.pdf",
        as_attachment=True
    )


@app.route("/analyze", methods=["POST"])
def analyze():

    resume_file = request.files["resume"]

    jd_text = request.form["jd"]

    # Save Resume
    resume_file.save(resume_file.filename)

    # Extract Resume Text
    resume_text = extract_text(resume_file.filename)

    # Extract JD Keywords
    jd_keywords = extract_keywords(jd_text).split()

    # ATS Score
    matched_keywords, missing_keywords, score = calculate_ats_score(
        resume_text,
        jd_keywords
    )

    # AI Prompt
    prompt = f"""
    Compare this resume with the job description.

    Resume:
    {resume_text}

    Job Description:
    {jd_text}

    Give:
    1. Missing technical skills
    2. Resume improvement suggestions
    3. ATS optimization tips
    """

    # REAL AI Suggestions using OpenRouter
    try:

        response = requests.post(
            url="https://openrouter.ai/api/v1/chat/completions",
            headers={
                "Authorization": f"Bearer {os.getenv('OPENROUTER_API_KEY')}",
                "Content-Type": "application/json"
            },
            json={
                "model": "openai/gpt-3.5-turbo",
                "messages": [
                    {
                        "role": "user",
                        "content": prompt
                    }
                ]
            }
        )

        data = response.json()

        ai_suggestions = data["choices"][0]["message"]["content"]

    except Exception as e:

        print(e)

        ai_suggestions = (
            "Real AI suggestions could not be generated."
        )

    # Generate PDF
    generate_pdf(
        score,
        matched_keywords,
        missing_keywords,
        ai_suggestions
    )

    # Return Response
    return jsonify({
        "matched_keywords": matched_keywords,
        "missing_keywords": missing_keywords,
        "score": score,
        "ai_suggestions": ai_suggestions,
        "pdf_report": "report.pdf"
    })


if __name__ == "__main__":
    app.run(debug=True)