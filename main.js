import * as THREE from 'https://cdn.skypack.dev/three@0.160.0';
import { OrbitControls } from 'https://cdn.skypack.dev/three@0.160.0/examples/jsm/controls/OrbitControls.js';

// --- Configuration ---
const TEXTURE_EARTH = 'https://unpkg.com/three-globe/example/img/earth-dark.jpg';
const TEXTURE_BUMP = 'https://unpkg.com/three-globe/example/img/earth-topology.png';

// --- State ---
let selectedCoords = null;
const audio = new Audio();
audio.crossOrigin = "anonymous";

// --- Scene Setup ---
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
document.getElementById('globe-container').appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.minDistance = 1.5;
controls.maxDistance = 5;

// --- Lighting ---
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);
const sunLight = new THREE.DirectionalLight(0xffffff, 1);
sunLight.position.set(5, 3, 5);
scene.add(sunLight);

// --- Globe ---
const textureLoader = new THREE.TextureLoader();
const earthGeometry = new THREE.SphereGeometry(1, 64, 64);
const earthMaterial = new THREE.MeshStandardMaterial({
    map: textureLoader.load(TEXTURE_EARTH),
    bumpMap: textureLoader.load(TEXTURE_BUMP),
    bumpScale: 0.05,
    roughness: 0.8,
    metalness: 0.2
});
const globe = new THREE.Mesh(earthGeometry, earthMaterial);
scene.add(globe);

camera.position.z = 2.5;

// --- Raycasting ---
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

function onMouseDown(event) {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObject(globe);

    if (intersects.length > 0) {
        const point = intersects[0].point;
        const coords = vectorToGeo(point.x, point.y, point.z, 1);
        handleLocationSelect(coords);
    }
}

function vectorToGeo(x, y, z, radius) {
    const lat = Math.asin(y / radius) * (180 / Math.PI);
    const lon = Math.atan2(x, z) * (180 / Math.PI);
    return { lat, lon };
}

// --- Logic ---
async function handleLocationSelect(coords) {
    selectedCoords = coords;
    console.log("Selected Coords:", coords);

    const sidebar = document.getElementById('sidebar');
    const list = document.getElementById('station-list');

    sidebar.classList.remove('hidden');
    list.innerHTML = `<div class="text-blue-400 animate-pulse">Searching the airwaves...</div>`;

    try {
        const stations = await fetchStations(coords.lat, coords.lon);
        renderStations(stations);
    } catch (error) {
        list.innerHTML = `<div class="text-red-400">Search failed. Try another spot.</div>`;
    }
}

async function fetchStations(lat, lon) {
    // For now, we fetch popular stations. In a full version, we'd use lat/lon.
    const res = await fetch('https://de1.api.radio-browser.info/json/stations/search?limit=10&hidebroken=true&order=clickcount&reverse=true');
    return res.json();
}

function renderStations(stations) {
    const list = document.getElementById('station-list');
    list.innerHTML = '';

    stations.forEach(station => {
        const item = document.createElement('div');
        item.className = 'p-3 rounded-lg hover:bg-white/5 cursor-pointer transition border border-transparent hover:border-blue-500/30';
        item.innerHTML = `
            <div class="font-bold text-sm truncate">${station.name}</div>
            <div class="text-xs text-gray-400">${station.country} | ${station.tags ? station.tags.split(',')[0] : 'Radio'}</div>
        `;
        item.onclick = () => playStation(station);
        list.appendChild(item);
    });
}

function playStation(station) {
    const hud = document.getElementById('player-hud');
    hud.classList.remove('hidden');

    document.getElementById('current-station-name').innerText = station.name;
    document.getElementById('current-station-meta').innerText = `${station.country} | ${station.tags || 'General'}`;

    audio.src = station.url_resolved;
    audio.play();
}

// --- Render Loop ---
function animate() {
    requestAnimationFrame(animate);
    controls.update();
    globe.rotation.y += 0.001;
    renderer.render(scene, camera);
}

window.addEventListener('mousedown', onMouseDown);
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();
