function seededRandom(seed) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function hslToRgb(h, s, l) {
  const hue = (n) => (n + h * 12) % 12;
  const channel = (n) => {
    const k = hue(n);
    const a = s * Math.min(l, 1 - l);
    return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
  };
  return [channel(0), channel(8), channel(4)];
}

export function createSpiralGalaxyData({ count = 3200, arms = 4, radius = 9, seed = 1 } = {}) {
  if (!Number.isInteger(count) || count <= 0 || !Number.isInteger(arms) || arms <= 0 || !Number.isFinite(radius) || radius <= 0) {
    throw new RangeError('Galaxy count, arms and radius must be positive values.');
  }

  const random = seededRandom(seed);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  for (let index = 0; index < count; index += 1) {
    const arm = index % arms;
    const radial = Math.pow(random(), 0.72) * radius;
    const angle = (arm / arms) * Math.PI * 2 + radial * 0.62 + (random() - 0.5) * 0.42;
    const spread = 0.12 + radial * 0.075;
    const x = Math.cos(angle) * radial + (random() - 0.5) * spread;
    const y = Math.sin(angle) * radial * 0.56 + (random() - 0.5) * spread * 0.55;
    const z = (random() - 0.5) * (0.18 + radial * 0.055);
    const warmth = Math.max(0, 1 - radial / radius);
    const [red, green, blue] = hslToRgb(0.58 + random() * 0.28 + warmth * 0.08, 0.62, 0.58 + random() * 0.22);

    positions.set([x, y, z], index * 3);
    colors.set([red, green, blue], index * 3);
  }

  return { positions, colors };
}
