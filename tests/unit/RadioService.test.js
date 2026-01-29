// tests/unit/RadioService.test.js
import { RadioService } from '../../src/backend/services/RadioService.js';
import { jest } from '@jest/globals';

global.fetch = jest.fn();

describe('RadioService', () => {
    beforeEach(() => {
        fetch.mockClear();
    });

    test('fetchStations returns mapped station objects', async () => {
        const mockData = [
            {
                stationuuid: '123',
                name: 'Test Radio',
                url_resolved: 'https://stream.url',
                tags: 'jazz,blues'
            }
        ];

        fetch.mockImplementationOnce(() =>
            Promise.resolve({
                ok: true,
                json: () => Promise.resolve(mockData),
            })
        );

        const result = await RadioService.fetchStations(51.5, -0.12);

        expect(Array.isArray(result)).toBe(true);
        expect(result[0]).toEqual({
            id: '123',
            name: 'Test Radio',
            url: 'https://stream.url',
            tags: ['jazz', 'blues']
        });

        expect(fetch).toHaveBeenCalledWith(expect.stringContaining('lat=51.5'));
        expect(fetch).toHaveBeenCalledWith(expect.stringContaining('lon=-0.12'));
        expect(fetch).toHaveBeenCalledWith(expect.stringContaining('ssl=true'));
    });
});
