from sqlalchemy import Column, Integer, Float, String
from database import Base

class Prediction(Base):

    __tablename__ = "predictions"

    id = Column(Integer, primary_key=True, index=True)

    attendance = Column(Float)

    assignment = Column(Float)

    internal = Column(Float)

    study_hours = Column(Float)

    prediction = Column(String)

    grade = Column(String)

    percentage = Column(Float)