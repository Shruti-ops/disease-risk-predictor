# Backend for Disease Risk Prediction

This folder is intended for a simple Python backend (Flask or FastAPI) to serve ML predictions and model interpretability (SHAP, LIME) for the React frontend.

## Suggested Structure
- `app.py`: Main API server
- `model/`: Pre-trained ML models (e.g., diabetes, heart disease)
- `requirements.txt`: Python dependencies

## Features
- Predict disease risk from input data
- Return SHAP and LIME explanations

## Getting Started
1. Create a virtual environment and activate it.
2. Install dependencies:
   ```sh
   pip install -r requirements.txt
   ```
3. Run the API server:
   ```sh
   python app.py
   ```

---

This backend is for demo/educational use only. Not for clinical use.
