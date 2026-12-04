/**
 * Projection shared by the journey map and scripts/make-map.mjs (keep the constants identical).
 * Equirectangular with a 40° standard parallel, cropped to lon −130…60: shapes keep close to true
 * proportions in a 760×300 frame.
 */
export const W = 760;
export const H = 300;
const LON0 = -130;
const LON1 = 60;
const LAT0 = 64;
const K = Math.cos((40 * Math.PI) / 180);
const LAT1 = LAT0 - ((LON1 - LON0) * K * H) / W;

export const px = (lon: number) => ((lon - LON0) / (LON1 - LON0)) * W;
export const py = (lat: number) => ((LAT0 - lat) / (LAT0 - LAT1)) * H;
