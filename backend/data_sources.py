import requests

cities = {
    "DELHI": {"lat": 28.7041, "lon": 77.1025},
    "MUMBAI": {"lat": 19.0760, "lon": 72.8777},
    "BANGALORE": {"lat": 12.9716, "lon": 77.5946},
    "KOLKATA": {"lat": 22.5726, "lon": 88.3639}
}

def get_food_banks_osm(lat, lon, radius=5000):
    """
    Fetch nearby food banks using OpenStreetMap Overpass API.
    """
    query = f"""
    [out:json];
    node(around:{radius},{lat},{lon})[amenity=food_bank];
    out;
    """
    url = "http://overpass-api.de/api/interpreter"
    response = requests.post(url, data=query)
    data = response.json()
    results = [{"name": item["tags"].get("name", "Unknown"), 
                "lat": item["lat"], "lon": item["lon"]} 
               for item in data.get("elements", [])]
    return results
