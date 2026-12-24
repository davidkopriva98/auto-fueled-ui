/**
 * Computes organic twinkle intensity in [0.28, 1.0] using a primary sine wave
 * blended with an inharmonic secondary wave.
 */
export function twinkleIntensity(timeSec: number, phase: number, freq: number): number {
	const primary = Math.sin(timeSec * freq + phase);
	const harmonic = Math.sin(timeSec * freq * 2.13 + phase * 1.7);
	const blended = (primary * 0.72 + harmonic * 0.28) * 0.5 + 0.5;
	const value = 0.28 + 0.72 * blended;

	return Math.min(1.0, Math.max(0.28, value));
}
