const https = require('https');

const BASE_URL = 'https://all.api.radio-browser.info/json';

function checkNYC() {
    const lat = 40.7128; // New York
    const lon = -74.0060;

    // The fixed URL
    const url = `${BASE_URL}/stations/search?lat=${lat}&long=${lon}&radius=50&ssl=true&limit=10&hidebroken=true&order=clickcount&reverse=true`;

    console.log("Checking URL:", url);

    https.get(url, (res) => {
        let data = '';
        res.on('data', c => data += c);
        res.on('end', () => {
            try {
                const stations = JSON.parse(data);
                console.log(`\nFound ${stations.length} stations.`);
                stations.forEach(s => {
                    console.log(`- ${s.name} (${s.country}, ${s.state})`);
                });

                // Content Audit
                const isNYC = stations.some(s => s.state && (s.state.includes("New York") || s.state.includes("NY")));
                if (isNYC) {
                    console.log("\nVERIFICATION: PASSED. Found New York stations.");
                } else {
                    console.log("\nVERIFICATION: FAILED. No 'New York' state tags found.");
                }

            } catch (e) {
                console.error("Parse Error:", e);
                console.log("Raw Data Preview:", data.substring(0, 100));
            }
        });
    }).on('error', (e) => {
        console.error("Network Error:", e);
    });
}

checkNYC();
