import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import accuracy_score
import joblib
from sklearn.metrics import confusion_matrix
import matplotlib.pyplot as plt
import seaborn as sns

# LOAD DATASET

df = pd.read_csv("student_performance_large_dataset.csv")

print(df.head())

# REMOVE MISSING VALUES

df = df.dropna()

# ENCODE CATEGORICAL COLUMNS

label_encoders = {}

for column in df.columns:

    if df[column].dtype == 'object':

        le = LabelEncoder()

        df[column] = le.fit_transform(df[column])

        label_encoders[column] = le

# TARGET COLUMN

target_column = "Final_Grade"

# FEATURES & TARGET

X = df[['Student_ID', 'Age', 'Gender', 'Study_Hours_per_Week', 'Exam_Score (%)', 'Attendance_Rate (%)', 'Sleep_Hours_per_Night', 'Final_Grade']]

y = df[target_column]

# TRAIN TEST SPLIT

X_train, X_test, y_train, y_test = train_test_split(

    X,
    y,
    test_size=0.2,
    random_state=42

)

# RANDOM FOREST MODEL

model = RandomForestClassifier(

    n_estimators=100,
    random_state=42

)

# TRAIN MODEL

model.fit(X_train, y_train)

# PREDICTION

y_pred = model.predict(X_test)

# ACCURACY

accuracy = accuracy_score(y_test, y_pred)
cm = confusion_matrix(y_test, y_pred)

plt.figure(figsize=(8,6))

sns.heatmap(

    cm,

    annot=True,

    fmt='d',

    cmap='Blues'

)

plt.title("Confusion Matrix")

plt.xlabel("Predicted")

plt.ylabel("Actual")

plt.show()
models = ["Random Forest"]

accuracies = [accuracy * 100]

plt.figure(figsize=(6,5))

plt.bar(models, accuracies)

plt.ylabel("Accuracy %")

plt.title("Model Accuracy")

plt.show()
importance = model.feature_importances_

features = X.columns

plt.figure(figsize=(10,5))

plt.bar(features, importance)

plt.xticks(rotation=45)

plt.title("Feature Importance")

plt.show()

print(f"Model Accuracy: {accuracy * 100:.2f}%")

# SAVE MODEL

joblib.dump(model, "student_model.pkl")

print("Real AI Model Trained Successfully 🔥")

