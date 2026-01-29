import { vectorToGeo } from '../../src/shared/utils/GeoUtils.js';

describe('GeoUtils', () => {
    test('converts (0, 0, radius) to (0, 0) lat/lon', () => {
        const radius = 100;
        const result = vectorToGeo(0, 0, radius, radius);
        expect(result.lat).toBeCloseTo(0);
        expect(result.lon).toBeCloseTo(0);
    });

    test('converts (0, radius, 0) to (90, 0) lat/lon', () => {
        const radius = 100;
        const result = vectorToGeo(0, radius, 0, radius);
        expect(result.lat).toBeCloseTo(90);
    });

    test('converts (0, -radius, 0) to (-90, 0) lat/lon', () => {
        const radius = 100;
        const result = vectorToGeo(0, -radius, 0, radius);
        expect(result.lat).toBeCloseTo(-90);
    });
});
