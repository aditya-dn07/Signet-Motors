export function getJourneyState(rawProgress: number) {
  const progress = Number.isFinite(rawProgress) ? Math.max(0, Math.min(1, rawProgress)) : 0;
  if (progress === 1) return { position: 1, activeStep: 3 };
  const leg = Math.floor(progress * 3);
  const phase = progress * 3 - leg;
  const movement = Math.max(0, Math.min(1, (phase - 0.12) / 0.76));
  const eased = movement * movement * (3 - 2 * movement);
  const position = (leg + eased) / 3;
  return { position, activeStep: Math.min(3, Math.floor(position * 3 + 0.00001)) };
}
