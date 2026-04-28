// Emergency button function
function requestAmbulance() {
  alert("🚑 Ambulance is on the way!\nETA: 10 minutes\nNearest hospital selected.");
}

// Add emergency location marker
L.marker([12.9716, 77.5946]).addTo(map)
  .bindPopup('Emergency Location')
  .openPopup();

// Add hospital marker
L.marker([12.95, 77.6]).addTo(map)
  .bindPopup('Nearest Hospital');

  L.marker([12.9716, 77.5946]).addTo(map)
  .bindPopup('Emergency Location')
  .openPopup();

L.marker([12.95, 77.6]).addTo(map)
  .bindPopup('Nearest Hospital');