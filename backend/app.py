from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import prediction
import data_sources

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "HungerScope API is running 🚀"}

@app.get("/foodbanks")
def foodbanks(city: str = "KOLKATA"):
    if city not in data_sources.cities:
        return {"error": "City not found"}
    lat, lon = data_sources.cities[city]["lat"], data_sources.cities[city]["lon"]
    return data_sources.get_food_banks_osm(lat, lon)

@app.get("/predict")
def predict(city: str = "KOLKATA"):
    hunger_score = prediction.predict_hunger(city)
    return {"city": city, "hunger_score": hunger_score}
