// Bloom Creative Resort map location: Santa Fe, New Mexico.
// The project uses the real address 129 W Palace Ave, Santa Fe, NM 87501.
const resortLocation = [35.6870, -105.9378];

const map = L.map("map").setView(resortLocation, 16);

L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
    maxZoom: 19,
    attribution: 'Sources: Esri, HERE, Garmin, USGS, Intermap, INCREMENT P, NRCan, Esri Japan, METI, Esri China (Hong Kong), Esri Korea, Esri (Thailand), NGCC, &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>, and the GIS User Community'
}).addTo(map);

L.marker(resortLocation)
    .addTo(map)
    .bindPopup("<strong>Bloom Creative Resort</strong><br>129 W Palace Ave, Santa Fe, NM 87501")
    .openPopup();
