const map = L.map('map').setView([22.5726, 88.3639], 12); // Default Kolkata

// OpenStreetMap tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19
}).addTo(map);

// Function to fetch hunger prediction
async function getHunger(city) {
    const response = await fetch(`http://127.0.0.1:8000/predict?city=${city}`);
    return await response.json();
}

// Function to fetch nearby food banks
async function getFoodBanks(city) {
    const response = await fetch(`http://127.0.0.1:8000/foodbanks?city=${city}`);
    return await response.json();
}

// Main function to load data on map
async function loadData() {
    const city = document.getElementById('city').value;
    const hungerData = await getHunger(city);
    const foodBanksData = await getFoodBanks(city);

    // Clear existing markers
    if (window.hungerMarker) map.removeLayer(window.hungerMarker);
    if (window.foodBankMarkers) {
        window.foodBankMarkers.forEach(marker => map.removeLayer(marker));
    }
    window.foodBankMarkers = [];

    // Update map center
    const cityCoords = {
        "KOLKATA": [22.5726, 88.3639],
        "DELHI": [28.7041, 77.1025],
        "MUMBAI": [19.0760, 72.8777],
        "BANGALORE": [12.9716, 77.5946]
    };
    map.setView(cityCoords[city], 12);

    // Add Hunger hotspot marker
    window.hungerMarker = L.circle(cityCoords[city], {
    color: 'red',
    fillColor: '#f03',
    fillOpacity: 0.3,
    radius: (hungerData.hunger_score || 50) * 50 // fallback to 50 if null
}).addTo(map)
.bindPopup(`Hunger Score: ${hungerData.hunger_score}`);

    // Add food bank markers
    foodBanksData.food_banks.forEach(fb => {
        const marker = L.marker([fb.lat, fb.lon])
            .addTo(map)
            .bindPopup(`${fb.name}`);
        window.foodBankMarkers.push(marker);
    });
}

// Event listener
document.getElementById('loadData').addEventListener('click', loadData);

// Load default city data
loadData();
