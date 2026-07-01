import axios from "axios"
import { useState } from "react"

function PredictionPage() {

  const [attendance, setAttendance] = useState("")
  const [assignment, setAssignment] = useState("")
  const [internal, setInternal] = useState("")
  const [studyHours, setStudyHours] = useState("")

  const [result, setResult] = useState(null)

  // AI PREDICTION

  const handlePrediction = async () => {

  try {

    const studentData = {

      attendance: Number(attendance),

      assignment: Number(assignment),

      internal: Number(internal),

      study_hours: Number(studyHours)

    }

    console.log(studentData)

    const response = await axios.post(

      "http://127.0.0.1:8000/predict",

      studentData

    )

    console.log(response.data)

    setResult(response.data)

  }

  catch (error) {

    console.log(error)

    alert("Prediction Failed ❌")

  }

}

    

  // PDF DOWNLOAD

  const downloadPDF = () => {

    window.print()

  }

  return (

    <div
      style={{
        minHeight: "100vh",
        background: "#f3f4f6",
        padding: "40px"
      }}
    >

      <h1
        style={{
          fontSize: "60px",
          fontWeight: "bold",
          marginBottom: "40px"
        }}
      >
        Prediction Result
      </h1>

      {/* FORM */}

      <div
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "25px",
          boxShadow: "0px 5px 20px rgba(0,0,0,0.1)"
        }}
      >

        <h2
          style={{
            fontSize: "40px",
            marginBottom: "30px"
          }}
        >
          Enter Student Data
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "30px"
          }}
        >

          <input

            type="number"

            placeholder="Attendance %"

            value={attendance}

            onChange={(e) => setAttendance(e.target.value)}

            style={inputStyle}
          />

          <input

            type="number"

            placeholder="Assignment Marks"

            value={assignment}

            onChange={(e) => setAssignment(e.target.value)}

            style={inputStyle}
          />

          <input

            type="number"

            placeholder="Internal Marks"

            value={internal}

            onChange={(e) => setInternal(e.target.value)}

            style={inputStyle}
          />

          <input

            type="number"

            placeholder="Study Hours"

            value={studyHours}

            onChange={(e) => setStudyHours(e.target.value)}

            style={inputStyle}
          />

        </div>

      </div>

      {/* BUTTONS */}

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "40px"
        }}
      >

        <button

          onClick={handlePrediction}

          style={predictButton}

        >

          Run AI Prediction

        </button>

        <button

          onClick={downloadPDF}

          style={pdfButton}

        >

          Download PDF Report

        </button>

      </div>

      {/* RESULT */}

      {

        result && (

          <div
            style={{
              marginTop: "50px",
              background: "white",
              padding: "40px",
              borderRadius: "25px",
              boxShadow: "0px 5px 20px rgba(0,0,0,0.1)"
            }}
          >

            <h2
              style={{
                fontSize: "40px",
                marginBottom: "30px"
              }}
            >
              AI Prediction Result
            </h2>

            <p style={resultText}>
              Prediction: {result.prediction}
            </p>

            <p style={resultText}>
              Grade: {result.grade}
            </p>

            <p style={resultText}>
              Percentage: {result.percentage}%
            </p>

            <p style={resultText}>
              Performance: {result.performance}
            </p>

          </div>

        )

      }

    </div>

  )

}

// INPUT STYLE

const inputStyle = {

  padding: "25px",

  borderRadius: "20px",

  border: "1px solid gray",

  fontSize: "22px",

  outline: "none"

}

// BUTTONS

const predictButton = {

  padding: "20px 40px",

  background: "linear-gradient(to right, purple, violet)",

  border: "none",

  borderRadius: "20px",

  color: "white",

  fontSize: "24px",

  cursor: "pointer"

}

const pdfButton = {

  padding: "20px 40px",

  background: "green",

  border: "none",

  borderRadius: "20px",

  color: "white",

  fontSize: "24px",

  cursor: "pointer"

}

// RESULT TEXT

const resultText = {

  fontSize: "28px",

  marginBottom: "20px"

}

export default PredictionPage