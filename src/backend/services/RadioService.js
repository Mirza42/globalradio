import stationData from '../data/stations.json' assert { type: 'json' };

export const RadioService = {
    // Mimic the async API signature for compatibility
    async fetchStations(lat, lon) {
        console.log(`[RadioService] Local Lookup: ${lat}, ${lon}`);

        // Find the closest city in our DB (Robust matching)
        // We use a small tolerance (e.g. 0.1 degree) to match the click to the stored city
        const cityMatch = stationData.find(city => {
            const latDiff = Math.abs(city.lat - lat);
            const lonDiff = Math.abs(city.lon - lon);
            return latDiff < 0.5 && lonDiff < 0.5;
        });

        if (cityMatch) {
            console.log(`[RadioService] Cache Hit: ${cityMatch.city}`);
            return cityMatch.stations.map(s => ({
                ...s,
                tags: Array.isArray(s.tags) ? s.tags : []
            }));
        }

        console.warn("[RadioService] No local data for this location.");
        return [];
    }
};
