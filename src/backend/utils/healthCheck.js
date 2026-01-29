const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

// Assume we are running from project root
const stationsFile = path.resolve(process.cwd(), 'src/backend/data/stations.json');
const reportFile = path.resolve(process.cwd(), 'health_log_v2.txt');

console.log(`Reading Stations from: ${stationsFile}`);
console.log(`Writing Report to: ${reportFile}`);

try {
    if (!fs.existsSync(stationsFile)) {
        console.error("STATIONS FILE NOT FOUND!");
        fs.writeFileSync(reportFile, "STATIONS FILE MISSING");
        process.exit(1);
    }

    const rawData = fs.readFileSync(stationsFile, 'utf8');
    const cityData = JSON.parse(rawData);

    checkAllParallel(cityData);
} catch (err) {
    fs.writeFileSync(reportFile, `CRITICAL ERROR: ${err.message}`);
    console.error(err);
}

async function checkAllParallel(data) {
    const promises = [];

    for (const city of data) {
        for (const station of city.stations) {
            promises.push(
                checkUrl(station.url).then(status => {
                    return {
                        city: city.city,
                        name: station.name,
                        url: station.url,
                        ok: status.ok,
                        code: status.code
                    };
                })
            );
        }
    }

    const checkResults = await Promise.all(promises);

    let logOutput = "=== STREAM HEALTH REPORT ===\n";
    let failures = 0;

    checkResults.forEach(r => {
        if (r.ok) {
            logOutput += `[PASS] ${r.name} (${r.city}) - Code: ${r.code}\n`;
        } else {
            logOutput += `[FAIL] ${r.name} (${r.city}) - Code: ${r.code}\n       URL: ${r.url}\n`;
            failures++;
        }
    });

    logOutput += `\nTotal Stations: ${checkResults.length}\n`;
    logOutput += `Failures: ${failures}\n`;

    fs.writeFileSync(reportFile, logOutput);
    console.log("Health Check Complete.");
}

function checkUrl(url) {
    return new Promise((resolve) => {
        if (!url) { resolve({ ok: false, code: 'NO_URL' }); return; }
        const client = url.startsWith('https') ? https : http;
        const options = { method: 'HEAD', timeout: 5000 };

        const req = client.request(url, options, (res) => {
            if (res.statusCode >= 200 && res.statusCode < 400) {
                resolve({ ok: true, code: res.statusCode });
            } else {
                resolve({ ok: false, code: res.statusCode });
            }
        });

        req.on('error', (e) => resolve({ ok: false, code: e.code || 'NET_ERR' }));
        req.on('timeout', () => { req.destroy(); resolve({ ok: false, code: 'TIMEOUT' }); });
        req.end();
    });
}
