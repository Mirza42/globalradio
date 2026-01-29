import { GlobeManager } from './globe.js';
import { AudioPlayer } from './audio.js';
import { RadioService } from '../backend/services/RadioService.js';
import { CITIES } from '../backend/data/cities.js';

let globe, player;

try {
    globe = new GlobeManager('globe-container');
    player = new AudioPlayer();

    if (globe) {
        // Add City Pins
        CITIES.forEach(city => {
            globe.createPin(city.lat, city.lon, city);
        });

        globe.animate();
        setupEventListeners();
    }
} catch (err) {
    console.error("Initialization error:", err);
}

function setupEventListeners() {
    window.addEventListener('mousedown', async (e) => {
        const target = globe.getIntersections(e);
        if (target) {
            handleSelection(target);
        } else {
            // If click is on empty globe, close the panel
            togglePanel(false);
        }
    });

    // Panel Controls
    const closePanel = document.getElementById('close-panel');
    closePanel.onclick = () => togglePanel(false);

    const playPauseBtn = document.getElementById('play-pause-btn');
    playPauseBtn.onclick = () => {
        player.toggle();
        updatePlayButton();
    };
}

async function handleSelection(target) {
    const panelTitle = document.getElementById('panel-title');
    const panelSubtitle = document.getElementById('panel-subtitle');
    const list = document.getElementById('station-list-panel');

    togglePanel(true);

    panelTitle.innerText = (target.name || "STATION SCAN").toUpperCase();
    panelSubtitle.innerText = `LAT: ${target.lat.toFixed(2)} | LON: ${target.lon.toFixed(2)}`;
    list.innerHTML = '<div class="text-blue-400 animate-pulse orbitron py-10 text-center text-[10px] tracking-widest">CONNECTING TO LOCAL AIRWAVES...</div>';

    try {
        // RADICAL FIX: Pass the specific city coords to the RadioService
        const stations = await RadioService.fetchStations(target.lat, target.lon);
        renderStations(stations);
    } catch (error) {
        console.error(error);
        list.innerHTML = '<div class="text-red-500 py-10 text-center text-xs">SIGNAL INTERRUPTED</div>';
    }
}

function renderStations(stations) {
    const list = document.getElementById('station-list-panel');
    list.innerHTML = '';

    if (stations.length === 0) {
        list.innerHTML = '<div class="text-gray-500 py-10 text-center uppercase text-[10px] tracking-widest">No local stations found in this sector</div>';
        return;
    }

    stations.forEach(station => {
        const el = document.createElement('div');
        el.className = 'group flex flex-col p-4 rounded-xl bg-white/5 border border-white/5 hover:border-blue-500/40 hover:bg-white/10 transition cursor-pointer';
        el.innerHTML = `
            <div class="flex items-start justify-between">
                <div class="flex-1">
                    <div class="font-bold text-sm group-hover:text-blue-400 transition truncate pr-4">${station.name}</div>
                    <div class="text-[9px] text-gray-500 uppercase tracking-tighter mt-1">${station.tags.slice(0, 2).join(' • ') || 'Live Feed'}</div>
                </div>
                <div class="w-6 h-6 rounded-full border border-white/10 flex items-center justify-center text-blue-400 group-hover:bg-blue-500 group-hover:text-white group-hover:border-transparent transition">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                </div>
            </div>
        `;
        el.onclick = () => playStation(station);
        list.appendChild(el);
    });
}

function togglePanel(show) {
    const panel = document.getElementById('station-panel');
    if (show) {
        panel.classList.remove('translate-x-full');
    } else {
        panel.classList.add('translate-x-full');
    }
}

function playStation(station) {
    const hud = document.getElementById('player-hud');
    hud.classList.remove('hidden');
    document.getElementById('current-station-name').innerText = station.name;
    document.getElementById('current-station-meta').innerText = station.tags.slice(0, 5).join(', ') || 'Global Stream';

    player.play(station.url).catch(err => {
        console.error("Playback failed:", err);
        document.getElementById('current-station-meta').innerText = "STREAM CONNECTION FAILED (SSL/CORS)";
    });
    updatePlayButton();
}

function updatePlayButton() {
    const btn = document.getElementById('play-pause-btn');
    btn.innerHTML = player.isPaused
        ? '<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="white" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>'
        : '<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="white" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>';
}
