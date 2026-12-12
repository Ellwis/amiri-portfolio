const PLANET_TEXTURES = [
  '/images/planets/earth.jpg',
  '/images/planets/mars.jpg',
  '/images/planets/jupiter.jpg',
  '/images/planets/saturn.jpg',
  '/images/planets/venus.jpg',
  '/images/planets/neptune.jpg',
  '/images/planets/mercury.jpg',
];

export function getPlanetTexturePath(index) {
  if (!Number.isInteger(index) || index < 0 || index >= PLANET_TEXTURES.length) {
    throw new RangeError(`Unknown planet index: ${index}`);
  }
  return PLANET_TEXTURES[index];
}
