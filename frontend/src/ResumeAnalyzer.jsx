import { useState } from "react";
import axios from "axios";

import {
  CircularProgressbar,
  buildStyles
} from "react-circular-progressbar";

import "react-circular-progressbar/dist/styles.css";


function ResumeAnalyzer() {

  const [resume, setResume] = useState(null);

  const [jd, setJd] = useState("");

  const [result, setResult] = useState(null);

  const [loading, setLoading] = useState(false);


  const analyzeResume = async () => {

    if (!resume || !jd) {

      alert("Please upload resume and enter job description");

      return;
    }

    try {

      setLoading(true);

      const formData = new FormData();

      formData.append("resume", resume);

      formData.append("jd", jd);

      const response = await axios.post(
        "http://127.0.0.1:5000/analyze",
        formData
      );

      setResult(response.data);

    } catch (error) {

      console.log(error);

      alert("Error analyzing resume");

    } finally {

      setLoading(false);
    }
  };


  return (

    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px",
        fontFamily: "Arial",
        backgroundColor: "#f5f5f5",
        minHeight: "100vh"
      }}
    >

      <h1
        style={{
          fontSize: "50px",
          color: "#222",
          marginBottom: "30px"
        }}
      >
        AI Resume Analyzer
      </h1>

      <input
        type="file"
        onChange={(e) => setResume(e.target.files[0])}
        style={{
          marginBottom: "20px"
        }}
      />

      <textarea
        rows="10"
        cols="60"
        placeholder="Paste Job Description"
        value={jd}
        onChange={(e) => setJd(e.target.value)}
        style={{
          padding: "15px",
          borderRadius: "10px",
          border: "1px solid #ccc",
          fontSize: "16px"
        }}
      />

      <br />

      <button
        onClick={analyzeResume}
        style={{
          padding: "14px 30px",
          backgroundColor: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          fontSize: "18px",
          fontWeight: "bold",
          marginTop: "20px"
        }}
      >
        Analyze Resume
      </button>

      <br />

      {loading && (
        <h2 style={{ color: "#2563eb" }}>
          Analyzing Resume...
        </h2>
      )}

      {result && (

        <div
          style={{
            backgroundColor: "white",
            padding: "30px",
            borderRadius: "15px",
            width: "700px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
            marginTop: "30px"
          }}
        >

          <div
            style={{
              width: 180,
              height: 180,
              margin: "auto"
            }}
          >

            <CircularProgressbar
              value={result.score}
              text={`${result.score}%`}
              styles={buildStyles({
                textSize: "16px",
                pathColor: "#16a34a",
                textColor: "#111"
              })}
            />

          </div>

          <br />

          <h2 style={{ color: "#16a34a" }}>
            Matched Skills
          </h2>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px"
            }}
          >

            {result.matched_keywords.map((item, index) => (

              <div
                key={index}
                style={{
                  backgroundColor: "#dcfce7",
                  color: "#166534",
                  padding: "8px 14px",
                  borderRadius: "20px",
                  fontWeight: "bold"
                }}
              >
                {item}
              </div>

            ))}

          </div>

          <br />

          <h2 style={{ color: "#dc2626" }}>
            Missing Skills
          </h2>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px"
            }}
          >

            {result.missing_keywords.map((item, index) => (

              <div
                key={index}
                style={{
                  backgroundColor: "#fee2e2",
                  color: "#991b1b",
                  padding: "8px 14px",
                  borderRadius: "20px",
                  fontWeight: "bold"
                }}
              >
                {item}
              </div>

            ))}

          </div>

          <br />

          <h2 style={{ color: "#2563eb" }}>
            AI Suggestions
          </h2>

          <div
            style={{
              backgroundColor: "#f1f5f9",
              padding: "20px",
              borderRadius: "10px",
              whiteSpace: "pre-wrap",
              lineHeight: "1.8"
            }}
          >
            {result.ai_suggestions}
          </div>

          <br />

          <a
            href="http://127.0.0.1:5000/report.pdf"
            target="_blank"
            rel="noreferrer"
            style={{
              textDecoration: "none"
            }}
          >

            <button
              style={{
                padding: "12px 24px",
                backgroundColor: "#16a34a",
                color: "white",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
                fontSize: "16px",
                fontWeight: "bold"
              }}
            >
              Download PDF Report
            </button>

          </a>

        </div>
      )}

      <p
        style={{
          marginTop: "30px",
          color: "gray"
        }}
      >
        Built using React + Flask + OpenRouter AI
      </p>

    </div>
  );
}

export default ResumeAnalyzer;