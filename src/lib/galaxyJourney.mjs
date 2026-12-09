export function clampProgress(value) {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

export function getJourneyPoint(progress) {
  const normalized = clampProgress(progress);
  return {
    x: 0,
    y: 0,
    z: normalized === 0 ? 0 : -100 * normalized,
  };
}
