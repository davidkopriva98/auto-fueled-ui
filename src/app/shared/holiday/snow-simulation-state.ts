const TWO_PI = Math.PI * 2;
const DEPOSIT_OFFSETS = [-1, 0, 1] as const;
const DEPOSIT_WEIGHTS = [0.45, 1.0, 0.45] as const;

export interface SnowSimulationOptions {
	flakeCount?: number;
	binCount?: number;
	maxAccumulation?: number;
	rng?: () => number;
}

function clamp(value: number, min: number, max: number): number {
	return Math.min(max, Math.max(min, value));
}

function sanitizeDimension(value: number): number {
	return Number.isFinite(value) && value > 0 ? value : 0;
}

/**
 * Pure, DOM-free snowfall and uneven melting snowdrift simulation.
 * Uses preallocated Float32Array buffers for zero per-frame heap allocations.
 */
export class SnowSimulationState {
	width: number;
	height: number;
	flakeCount: number;
	binCount: number;
	maxAcc: number;
	elapsed = 0;

	flakeX: Float32Array;
	flakeY: Float32Array;
	flakeSizeNorm: Float32Array;
	flakeRadius: Float32Array;
	flakeSpeed: Float32Array;
	flakeDriftAmp: Float32Array;
	flakeDriftFreq: Float32Array;
	flakePhase: Float32Array;
	flakeBaseAlpha: Float32Array;

	binCapMultipliers: Float32Array;
	snowHeights: Float32Array;

	private relaxScratch: Float32Array;
	private depositCount = 0;
	private readonly maxAccumulationCap: number;
	private readonly explicitFlakeCount?: number;
	private readonly explicitBinCount?: number;
	private readonly rng: () => number;
	private readonly phaseA: number;
	private readonly phaseB: number;
	private readonly phaseC: number;

	constructor(width: number, height: number, options: SnowSimulationOptions = {}) {
		this.rng = options.rng ?? Math.random;
		this.maxAccumulationCap = options.maxAccumulation ?? 62;
		this.explicitFlakeCount = options.flakeCount;
		this.explicitBinCount = options.binCount;

		this.width = sanitizeDimension(width);
		this.height = sanitizeDimension(height);
		this.maxAcc = Math.min(this.maxAccumulationCap, this.height * 0.45);
		this.flakeCount = this.computeFlakeCount(this.width);
		this.binCount = this.computeBinCount(this.width);

		this.phaseA = this.rng() * TWO_PI;
		this.phaseB = this.rng() * TWO_PI;
		this.phaseC = this.rng() * TWO_PI;

		this.flakeX = new Float32Array(this.flakeCount);
		this.flakeY = new Float32Array(this.flakeCount);
		this.flakeSizeNorm = new Float32Array(this.flakeCount);
		this.flakeRadius = new Float32Array(this.flakeCount);
		this.flakeSpeed = new Float32Array(this.flakeCount);
		this.flakeDriftAmp = new Float32Array(this.flakeCount);
		this.flakeDriftFreq = new Float32Array(this.flakeCount);
		this.flakePhase = new Float32Array(this.flakeCount);
		this.flakeBaseAlpha = new Float32Array(this.flakeCount);

		this.binCapMultipliers = new Float32Array(this.binCount);
		this.snowHeights = new Float32Array(this.binCount);
		this.relaxScratch = new Float32Array(this.binCount);

		this.initBins(true);
		this.initFlakes();
	}

	step(rawDt: number): void {
		if (this.width <= 0 || this.height <= 0 || !Number.isFinite(rawDt) || rawDt <= 0) {
			return;
		}

		const dt = clamp(rawDt, 0, 0.05);
		this.elapsed += dt;

		const width = this.width;
		const height = this.height;
		const binCount = this.binCount;
		const maxAcc = this.maxAcc;
		const wrapSpan = width + 16;

		for (let i = 0; i < this.flakeCount; i++) {
			let y = this.flakeY[i] + this.flakeSpeed[i] * dt;
			let x = this.flakeX[i] + Math.cos(this.elapsed * this.flakeDriftFreq[i] + this.flakePhase[i]) * this.flakeDriftAmp[i] * dt;

			if (x < -8) {
				x = width + 8 - ((-8 - x) % wrapSpan);
			} else if (x > width + 8) {
				x = -8 + ((x - (width + 8)) % wrapSpan);
			}

			const centerBin = clamp(Math.floor((x / width) * binCount), 0, binCount - 1);

			if (y >= height - this.snowHeights[centerBin]) {
				const sizeNorm = this.flakeSizeNorm[i];
				const baseAmount = maxAcc * (0.025 + sizeNorm * 0.03);

				for (let k = 0; k < 3; k++) {
					const idx = centerBin + DEPOSIT_OFFSETS[k];
					if (idx < 0 || idx >= binCount) {
						continue;
					}
					const profile = this.binCapMultipliers[idx];
					const localCap = maxAcc * profile;
					const current = this.snowHeights[idx];
					if (current < localCap) {
						const headroom = clamp(1 - current / localCap, 0, 1);
						const delta = baseAmount * DEPOSIT_WEIGHTS[k] * profile * (0.22 + 0.78 * headroom);
						this.snowHeights[idx] = Math.min(localCap, current + delta);
					}
				}

				this.depositCount++;
				if (this.depositCount % 3 === 0) {
					this.relaxSlopes();
				}

				x = this.rng() * width;
				y = -this.rng() * height * 0.12 - 4;
			}

			this.flakeX[i] = x;
			this.flakeY[i] = y;
		}

		if (maxAcc > 0) {
			const melt = maxAcc * 0.0045 * dt;
			for (let b = 0; b < binCount; b++) {
				if (this.snowHeights[b] > 0) {
					this.snowHeights[b] = Math.max(0, this.snowHeights[b] - melt);
				}
			}
		}
	}

	resize(newWidth: number, newHeight: number): void {
		const sanitizedW = sanitizeDimension(newWidth);
		const sanitizedH = sanitizeDimension(newHeight);

		if (sanitizedW === this.width && sanitizedH === this.height) {
			return;
		}

		const prevWidth = this.width;
		const prevHeight = this.height;
		const prevMaxAcc = this.maxAcc;
		const prevBins = this.snowHeights;
		const prevBinCount = this.binCount;

		this.width = sanitizedW;
		this.height = sanitizedH;
		this.maxAcc = Math.min(this.maxAccumulationCap, this.height * 0.45);

		const nextBinCount = this.computeBinCount(this.width);
		const nextFlakeCount = this.computeFlakeCount(this.width);

		if (nextBinCount !== prevBinCount) {
			this.binCount = nextBinCount;
			this.binCapMultipliers = new Float32Array(nextBinCount);
			this.snowHeights = new Float32Array(nextBinCount);
			this.relaxScratch = new Float32Array(nextBinCount);
			this.initBins(false);

			if (prevBinCount > 0 && prevMaxAcc > 0 && this.maxAcc > 0) {
				const scale = this.maxAcc / prevMaxAcc;
				for (let b = 0; b < nextBinCount; b++) {
					const srcPos = (b / (nextBinCount - 1)) * (prevBinCount - 1);
					const low = Math.floor(srcPos);
					const high = Math.min(prevBinCount - 1, low + 1);
					const frac = srcPos - low;
					const interpolated = prevBins[low] * (1 - frac) + prevBins[high] * frac;
					const cap = this.maxAcc * this.binCapMultipliers[b];
					this.snowHeights[b] = clamp(interpolated * scale, 0, cap);
				}
			} else {
				this.initBins(true);
			}
		} else if (prevMaxAcc > 0 && this.maxAcc > 0) {
			const scale = this.maxAcc / prevMaxAcc;
			for (let b = 0; b < this.binCount; b++) {
				const cap = this.maxAcc * this.binCapMultipliers[b];
				this.snowHeights[b] = clamp(this.snowHeights[b] * scale, 0, cap);
			}
		} else {
			this.initBins(true);
		}

		if (nextFlakeCount !== this.flakeCount) {
			this.flakeCount = nextFlakeCount;
			this.flakeX = new Float32Array(nextFlakeCount);
			this.flakeY = new Float32Array(nextFlakeCount);
			this.flakeSizeNorm = new Float32Array(nextFlakeCount);
			this.flakeRadius = new Float32Array(nextFlakeCount);
			this.flakeSpeed = new Float32Array(nextFlakeCount);
			this.flakeDriftAmp = new Float32Array(nextFlakeCount);
			this.flakeDriftFreq = new Float32Array(nextFlakeCount);
			this.flakePhase = new Float32Array(nextFlakeCount);
			this.flakeBaseAlpha = new Float32Array(nextFlakeCount);
			this.initFlakes();
		} else {
			const xScale = prevWidth > 0 ? this.width / prevWidth : 0;
			const yScale = prevHeight > 0 ? this.height / prevHeight : 0;
			for (let i = 0; i < this.flakeCount; i++) {
				this.flakeX[i] = xScale > 0 ? this.flakeX[i] * xScale : this.rng() * this.width;
				this.flakeY[i] = yScale > 0 ? this.flakeY[i] * yScale : this.rng() * this.height;
				this.flakeSpeed[i] = (0.14 + this.flakeSizeNorm[i] * 0.16) * this.height;
			}
		}
	}

	flakeAlpha(index: number): number {
		if (this.height <= 0) {
			return 0;
		}
		const fadeIn = clamp(this.flakeY[index] / (this.height * 0.28), 0, 1);
		return this.flakeBaseAlpha[index] * fadeIn;
	}

	private computeFlakeCount(width: number): number {
		if (this.explicitFlakeCount !== undefined) {
			return Math.max(0, Math.floor(this.explicitFlakeCount));
		}
		if (width <= 0) {
			return 34;
		}
		return clamp(Math.round(width / 12), 34, 96);
	}

	private computeBinCount(width: number): number {
		if (this.explicitBinCount !== undefined) {
			return Math.max(2, Math.floor(this.explicitBinCount));
		}
		return Math.max(48, Math.round(width / 16));
	}

	private initBins(seedInitialDusting: boolean): void {
		const denom = Math.max(1, this.binCount - 1);
		for (let b = 0; b < this.binCount; b++) {
			const t = b / denom;
			const raw =
				0.68 +
				Math.sin(t * TWO_PI * 1.35 + this.phaseA) * 0.28 +
				Math.cos(t * TWO_PI * 2.6 + this.phaseB) * 0.16 +
				Math.sin(t * TWO_PI * 4.1 + this.phaseC) * 0.08;
			const mult = clamp(raw, 0.32, 1.0);
			this.binCapMultipliers[b] = mult;
			if (seedInitialDusting) {
				this.snowHeights[b] = this.maxAcc * mult * 0.14;
			}
		}
	}

	private initFlakes(): void {
		for (let i = 0; i < this.flakeCount; i++) {
			const sizeNorm = this.rng();
			this.flakeSizeNorm[i] = sizeNorm;
			this.flakeRadius[i] = 1.2 + sizeNorm * 1.9;
			this.flakeSpeed[i] = (0.14 + sizeNorm * 0.16) * this.height;
			this.flakeDriftAmp[i] = 6 + this.rng() * 14;
			this.flakeDriftFreq[i] = 0.7 + this.rng() * 1.1;
			this.flakePhase[i] = this.rng() * TWO_PI;
			this.flakeBaseAlpha[i] = 0.36 + sizeNorm * 0.48;
			this.flakeX[i] = this.rng() * this.width;
			this.flakeY[i] = this.rng() * this.height;
		}
	}

	private relaxSlopes(): void {
		const maxSlope = this.maxAcc * 0.065;
		const binCount = this.binCount;
		this.relaxScratch.fill(0);

		for (let b = 0; b < binCount - 1; b++) {
			const diff = this.snowHeights[b] - this.snowHeights[b + 1];
			const absDiff = Math.abs(diff);
			if (absDiff > maxSlope) {
				const transfer = (absDiff - maxSlope) * 0.35 * (diff > 0 ? 1 : -1);
				this.relaxScratch[b] -= transfer;
				this.relaxScratch[b + 1] += transfer;
			}
		}

		for (let b = 0; b < binCount; b++) {
			const cap = this.maxAcc * this.binCapMultipliers[b];
			this.snowHeights[b] = clamp(this.snowHeights[b] + this.relaxScratch[b], 0, cap);
		}
	}
}
