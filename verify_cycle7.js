const https = require('https');

const BASE_URL = 'https://de1.api.radio-browser.info/json';

function verifyCycle7() {
    // New York Coordinates
    const lat = 40.7128;
    const lon = -74.0060;
    const radius = 50;

    // The Corrected URL
    const url = `${BASE_URL}/stations/bygeoloc/${lat}/${lon}/${radius}?limit=30&order=clickcount`;

    console.log("TESTING URL:", url);

    https.get(url, (res) => {
        let data = '';
        res.on('data', c => data += c);
        res.on('end', () => {
            try {
                const stations = JSON.parse(data);
                console.log(`\nAPI returned ${stations.length} stations.`);

                // Filter as per service
                const httpsStations = stations.filter(s => s.url_resolved && s.url_resolved.startsWith('https'));
                console.log(`HTTPS Compatible: ${httpsStations.length}`);

                // VERIFICATION LOGIC
                // Look for "New York" in state or "new york"
                const nyStations = httpsStations.filter(s =>
                    (s.state && s.state.toLowerCase().includes('new york')) ||
                    (s.tags && s.tags.includes('nyc'))
                );

                console.log(`\n--- VERIFIED NYC STATIONS (${nyStations.length}) ---`);
                nyStations.slice(0, 5).forEach(s => console.log(`[PASS] ${s.name} | State: ${s.state}`));

                if (nyStations.length > 0) {
                    console.log("\n>>> STATUS: SUCCESS (Data Leakage Plugged) <<<");
                } else {
                    console.log("\n>>> STATUS: FAILURE (Still no NYC stations) <<<");
                    // Print top 3 to see what we got instead
                    console.log("Top 3 returned:");
                    httpsStations.slice(0, 3).forEach(s => console.log(`${s.name} (${s.country}, ${s.state})`));
                }

            } catch (e) {
                console.error("Parse Error:", e);
            }
        });
    }).on('error', console.error);
}

verifyCycle7();
