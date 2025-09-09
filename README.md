# HungerScope 🚀

**HungerScope** is an AI-powered platform to predict hunger hotspots and locate nearby food banks in real-time.  
It helps NGOs, volunteers, and local authorities deliver food efficiently to areas with the highest need.

---

## Features
- Predict daily hunger score for major cities (Kolkata, Delhi, Mumbai, Bangalore).
- Show nearby food banks on an interactive map using OpenStreetMap.
- Frontend dashboard with Leaflet.js for live visualization.
- Fully free and hackathon-ready (no API keys required).

---

## Tech Stack
- **Backend:** FastAPI, Python
- **Frontend:** HTML, CSS, JavaScript, Leaflet.js
- **Data Sources:** OpenStreetMap Overpass API (food bank locations)

---

## Project Structure

hungerscope/
│── backend/
│ │── app.py
│ │── prediction.py
│ │── data_sources.py
│
│── frontend/
│ │── index.html
│ │── script.js
│ │── style.css
│
│── README.md


---

## How to Run

### Backend
1. Open terminal and navigate to backend folder:

```bash
cd backend

2.Run FastAPI server:

uvicorn app:app --reload

Frontend

 1. Open frontend/index.html in a browser.

 2. Select a city and click Load Hunger Data.

 3. View hunger hotspots and nearby food banks on the map.

 Example Usage

Predict hunger score:

http://127.0.0.1:8000/predict?city=KOLKATA


Get nearby food banks:

http://127.0.0.1:8000/foodbanks?city=KOLKATA


Interactive dashboard: Open index.html in browser.