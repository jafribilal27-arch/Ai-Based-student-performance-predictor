from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI
from pydantic import BaseModel
import numpy as np
import joblib

from database import engine, SessionLocal
from models import Base, Prediction

# CREATE TABLES

Base.metadata.create_all(bind=engine)

# FASTAPI APP

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# LOAD MODEL

model = joblib.load("student_model.pkl")

# INPUT MODEL

class Student(BaseModel):

    attendance: float
    assignment: float
    internal: float
    study_hours: float

# HOME ROUTE

@app.get("/")
def home():

    return {

        "message": "AI Student Predictor Running 🔥"

    }

# PREDICT ROUTE

@app.post("/predict")
def predict(data: Student):

    db = SessionLocal()

    # INPUT FEATURES

    features = np.array([[
        data.attendance,
        data.assignment,
        data.internal,
        data.study_hours
    ]])

    # MODEL PREDICTION

    prediction = model.predict(features)[0]

    # CALCULATE PERCENTAGE

    percentage = (

        data.attendance +
        data.assignment +
        data.internal

    ) / 3

    # GRADE LOGIC

    if percentage >= 90:

        grade = "A"

    elif percentage >= 75:

        grade = "B"

    elif percentage >= 60:

        grade = "C"

    else:

        grade = "F"

    # SAVE TO DATABASE

    new_prediction = Prediction(

        attendance=data.attendance,

        assignment=data.assignment,

        internal=data.internal,

        study_hours=data.study_hours,

        prediction=str(prediction),

        grade=grade,

        percentage=round(percentage, 2)

    )

    db.add(new_prediction)

    db.commit()

    db.refresh(new_prediction)

    # RETURN RESULT

    return {

        "prediction": str(prediction),

        "percentage": round(percentage, 2),

        "grade": grade,

        "performance": str(prediction)

    }

# HISTORY ROUTE

@app.get("/history")
def get_history():

    db = SessionLocal()

    history = db.query(Prediction).all()

    return history