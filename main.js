const geoKey = "7f784e81aa43428db6a14c10f8fcc087"; 
const biratnagarBounds = [[87.2036, 26.4015], [87.3524, 26.5412]];
let map;
let markers = [];
let allRoutes = [];

window.onload = () => showSection('dashboard');

// --- 3D MAP INITIALIZATION ---
function init3DMap(containerId) {
    if (map) map.remove();
    setTimeout(() => {
        const container = document.getElementById(containerId);
        if (!container) return;

        map = new maplibregl.Map({
            container: containerId,
            style: `https://maps.geoapify.com/v1/styles/osm-carto/style.json?apiKey=${geoKey}`,
            center: [87.2718, 26.4525], 
            zoom: 15, pitch: 55, bearing: -10,
            maxBounds: biratnagarBounds,
            antialias: true
        });

        map.on('load', () => {
            map.addLayer({
                'id': '3d-buildings', 'source': 'osm', 'source-layer': 'building',
                'type': 'fill-extrusion', 'minzoom': 15,
                'paint': {
                    'fill-extrusion-color': '#e2e8f0',
                    'fill-extrusion-height': ['get', 'render_height'],
                    'fill-extrusion-base': ['get', 'render_min_height'],
                    'fill-extrusion-opacity': 0.8
                }
            });
        });
    }, 200);
}

// --- ROUTING LOGIC ---
async function calculateRoute() {
    const fromVal = document.getElementById('from-loc').value;
    const toVal = document.getElementById('to-loc').value;
    const listDiv = document.getElementById('route-list');

    if (!fromVal || !toVal) return alert("Please enter both locations.");

    try {
        listDiv.innerHTML = "<p>Finding city paths...</p>";
        const start = await getCoords(fromVal);
        const end = await getCoords(toVal);

        // Fetch up to 3 alternative paths
        const res = await fetch(`https://api.geoapify.com/v1/routing?waypoints=${start.lat},${start.lon}|${end.lat},${end.lon}&mode=drive&results=3&apiKey=${geoKey}`);
        const data = await res.json();
        
        allRoutes = data.features;
        addMarkers(start, end);
        renderRouteList();
        drawSelectedRoute(0); // Select first by default

    } catch (e) {
        listDiv.innerHTML = "<p>Route not found. Try more specific names.</p>";
    }
}

async function getCoords(query) {
    const res = await fetch(`https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(query + ", Biratnagar")}&filter=rect:87.2036,26.4015,87.3524,26.5412&apiKey=${geoKey}`);
    const data = await res.json();
    return { lon: data.features[0].geometry.coordinates[0], lat: data.features[0].geometry.coordinates[1] };
}

function addMarkers(start, end) {
    markers.forEach(m => m.remove());
    markers = [];
    const sEl = document.createElement('div'); sEl.innerHTML = '<div style="font-size:30px;">📍</div>';
    const eEl = document.createElement('div'); eEl.innerHTML = '<div style="font-size:30px;">🏁</div>';
    markers.push(new maplibregl.Marker(sEl).setLngLat([start.lon, start.lat]).addTo(map));
    markers.push(new maplibregl.Marker(eEl).setLngLat([end.lon, end.lat]).addTo(map));
}

function renderRouteList() {
    const listDiv = document.getElementById('route-list');
    listDiv.innerHTML = "";
    allRoutes.forEach((route, i) => {
        const p = route.properties;
        const div = document.createElement('div');
        div.className = `route-item ${i === 0 ? 'active' : ''}`;
        div.onclick = () => {
            document.querySelectorAll('.route-item').forEach(el => el.classList.remove('active'));
            div.classList.add('active');
            drawSelectedRoute(i);
        };
        div.innerHTML = `
            <div class="route-info">
                <strong>Option ${i + 1}</strong>
                <span>${Math.round(p.time/60)}m</span>
            </div>
            <p>${(p.distance/1000).toFixed(1)} km via city path</p>
        `;
        listDiv.appendChild(div);
    });
}

function drawSelectedRoute(index) {
    const route = allRoutes[index];
    if (map.getLayer('route-line')) { map.removeLayer('route-line'); map.removeSource('route-line'); }
    map.addSource('route-line', { type: 'geojson', data: route });
    map.addLayer({
        id: 'route-line', type: 'line', source: 'route-line',
        paint: { 'line-color': '#3b82f6', 'line-width': 7, 'line-opacity': 0.8 }
    });
    const c = route.geometry.coordinates[0];
    const b = c.reduce((acc, curr) => acc.extend(curr), new maplibregl.LngLatBounds(c[0], c[0]));
    map.fitBounds(b, { padding: 70 });
}

// --- NAVIGATION ---
function showSection(id) {
    const display = document.getElementById('dynamic-display');
    const btns = document.querySelectorAll('.nav-btn');
    btns.forEach(b => b.classList.remove('active'));

    if (id === 'dashboard') {
        display.innerHTML = `
            <div class="grid-layout">
                <div class="card"><h3>Suggested Routes</h3><div id="route-list"><p>Search a route to start.</p></div></div>
                <div class="card"><div id="map-box" style="height:450px; border-radius:15px;"></div></div>
            </div>`;
        init3DMap('map-box');
    } else if (id === 'emergency') {
        display.innerHTML = `
            <div class="card emergency-view">
                <h3 style="color:#ef4444; margin-bottom:15px;">🚨 Emergency Services</h3>
                <div class="emergency-actions">
                    <a href="tel:100" class="emergency-link-btn">📞 Call Police (100)</a>
                    <a href="tel:102" class="emergency-link-btn">🚑 Call Ambulance (102)</a>
                </div>
            </div>`;
    }
}