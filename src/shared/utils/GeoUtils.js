/**
 * Converts 3D Cartesian coordinates to Latitude and Longitude.
 * @param {number} x, y, z - Cartesian coordinates.
 * @param {number} radius - Radius of the sphere.
 * @returns {Object} { lat, lon }
 */
export function vectorToGeo(x, y, z, radius) {
    const lat = Math.asin(y / radius) * (180 / Math.PI);
    const lon = Math.atan2(x, z) * (180 / Math.PI);
    return { lat: Number(lat.toFixed(4)), lon: Number(lon.toFixed(4)) };
}
