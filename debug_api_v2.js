const https = require('https');

function fetchUrl(url) {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => resolve(JSON.parse(data)));
        }).on('error', reject);
    });
}

async function run() {
    const lat = 40.7128;
    const lon = -74.0060;

    // TEST 1: Current Logic (lon)
    const url1 = `https://de1.api.radio-browser.info/json/stations/search?lat=${lat}&lon=${lon}&radius=50&ssl=true&limit=5&order=clickcount&reverse=true`;
    console.log("TEST 1 (lon):");
    try {
        const d1 = await fetchUrl(url1);
        console.log(`Count: ${d1.length}`);
        if (d1.length) console.log(`First: ${d1[0].name}, ${d1[0].country}, ${d1[0].state}`);
    } catch (e) { console.log(e.message); }

    // TEST 2: Fixed Logic (longitude) - Note: RadioBrowser often accepts 'minus' for west, but parameter name might be 'long' or 'longitude'
    const url2 = `https://de1.api.radio-browser.info/json/stations/search?lat=${lat}&long=${lon}&radius=50&ssl=true&limit=5&order=clickcount&reverse=true`;
    console.log("\nTEST 2 (long):");
    try {
        const d2 = await fetchUrl(url2);
        console.log(`Count: ${d2.length}`);
        if (d2.length) console.log(`First: ${d2[0].name}, ${d2[0].country}, ${d2[0].state}`);
    } catch (e) { console.log(e.message); }
}

run();
