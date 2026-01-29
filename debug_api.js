const BASE_URL = 'https://de1.api.radio-browser.info/json';
const fetch = require('node-fetch'); // Need this if running in node, but actually for this env I might need raw node https or just assume fetch exists in modern node. 
// Wait, the environment node version is 18+ usually.

async function testFetch() {
    const lat = 40.7128;
    const lon = -74.0060; // NY

    // CURRENT LOGIC (Potential Bug: 'lon' vs 'long')
    const url1 = `${BASE_URL}/stations/search?lat=${lat}&lon=${lon}&radius=50&ssl=true&limit=5&hidebroken=true&order=clickcount&reverse=true`;

    console.log("TEST 1 (Current Logic): " + url1);
    try {
        const res1 = await fetch(url1);
        const data1 = await res1.json();
        console.log("Result Count: " + data1.length);
        if (data1.length > 0) {
            console.log("Sample 1:", data1[0].name, data1[0].country, data1[0].tags);
        }
    } catch (e) { console.error(e); }

    // HYPOTHESIS: 'longitude' parameter
    const url2 = `${BASE_URL}/stations/search?lat=${lat}&long=${lon}&radius=50&ssl=true&limit=5&hidebroken=true&order=clickcount&reverse=true`;
    console.log("\nTEST 2 (Fixed Param 'long'): " + url2);
    try {
        const res2 = await fetch(url2);
        const data2 = await res2.json();
        console.log("Result Count: " + data2.length);
        if (data2.length > 0) {
            console.log("Sample 1:", data2[0].name, data2[0].country, data2[0].tags);
        }
    } catch (e) { console.error(e); }

    // HYPOTHESIS: bygeoloc endpoint
    const url3 = `${BASE_URL}/stations/bygeoloc/${lat}/${lon}/50?limit=5&order=clickcount`;
    console.log("\nTEST 3 (bygeoloc): " + url3);
    try {
        const res3 = await fetch(url3);
        const data3 = await res3.json();
        console.log("Result Count: " + data3.length);
        if (data3.length > 0) {
            console.log("Sample 1:", data3[0].name, data3[0].country, data3[0].tags);
        }
    } catch (e) { console.error(e); }
}

testFetch();
