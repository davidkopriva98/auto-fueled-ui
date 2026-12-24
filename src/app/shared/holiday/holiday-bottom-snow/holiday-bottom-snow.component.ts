import { isPlatformBrowser } from '@angular/common';
import {
	ChangeDetectionStrategy,
	Component,
	DestroyRef,
	effect,
	ElementRef,
	inject,
	NgZone,
	PLATFORM_ID,
	signal,
	viewChild,
} from '@angular/core';

import { isSnowActive } from '../holiday-season';
import { isDarkTheme } from '../holiday-theme';
import { SnowSimulationState } from '../snow-simulation-state';

const SNOW_CANVAS_HEIGHT = 240;
const SNOW_MAX_ACCUMULATION = 34;

@Component({
	selector: 'app-holiday-bottom-snow',
	templateUrl: './holiday-bottom-snow.component.html',
	styleUrl: './holiday-bottom-snow.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: {
		'aria-hidden': 'true',
		'[style.display]': 'active() ? "block" : "none"',
	},
})
export class HolidayBottomSnowComponent {
	protected readonly active = signal(isSnowActive());
	private readonly canvasRef = viewChild<ElementRef<HTMLCanvasElement>>('canvas');
	private readonly ngZone = inject(NgZone);
	private readonly destroyRef = inject(DestroyRef);
	private readonly platformId = inject(PLATFORM_ID);

	private rafId: number | null = null;
	private resizeObserver: ResizeObserver | null = null;
	private ctx: CanvasRenderingContext2D | null = null;
	private simulation: SnowSimulationState | null = null;
	private driftGradient: CanvasGradient | null = null;
	private lastFrameMs = 0;
	private reducedMotion = false;
	private darkTheme = false;

	constructor() {
		if (!isPlatformBrowser(this.platformId)) {
			return;
		}

		const reducedMotionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
		const darkSchemeQuery = window.matchMedia?.('(prefers-color-scheme: dark)');
		this.reducedMotion = reducedMotionQuery?.matches ?? false;
		this.darkTheme = isDarkTheme();

		const onReducedMotionChange = (event: MediaQueryListEvent): void => {
			this.reducedMotion = event.matches;
			this.syncAnimationState();
		};
		const onColorSchemeChange = (): void => {
			this.darkTheme = isDarkTheme();
			this.rebuildGradient();
			this.drawFrame(!this.reducedMotion);
		};
		const onVisibilityChange = (): void => {
			const nextActive = isSnowActive();
			if (nextActive !== this.active()) {
				this.ngZone.run(() => this.active.set(nextActive));
			}
			this.darkTheme = isDarkTheme();
			this.rebuildGradient();
			this.syncAnimationState();
		};

		this.ngZone.runOutsideAngular(() => {
			reducedMotionQuery?.addEventListener('change', onReducedMotionChange);
			darkSchemeQuery?.addEventListener('change', onColorSchemeChange);
			document.addEventListener('visibilitychange', onVisibilityChange);
		});

		effect(() => {
			const canvas = this.canvasRef()?.nativeElement;
			this.cleanupCanvas();
			if (!canvas || !this.active()) {
				return;
			}
			this.setupCanvas(canvas);
		});

		this.destroyRef.onDestroy(() => {
			this.cleanupCanvas();
			reducedMotionQuery?.removeEventListener('change', onReducedMotionChange);
			darkSchemeQuery?.removeEventListener('change', onColorSchemeChange);
			document.removeEventListener('visibilitychange', onVisibilityChange);
		});
	}

	private setupCanvas(canvas: HTMLCanvasElement): void {
		this.ctx = canvas.getContext('2d');
		if (!this.ctx) {
			return;
		}

		this.ngZone.runOutsideAngular(() => {
			const updateSize = (): void => {
				const rect = canvas.getBoundingClientRect();
				const cssWidth = Math.max(0, rect.width);
				const cssHeight = Math.max(0, rect.height || SNOW_CANVAS_HEIGHT);
				if (cssWidth === 0 || cssHeight === 0) {
					return;
				}
				const dpr = window.devicePixelRatio || 1;
				canvas.width = Math.round(cssWidth * dpr);
				canvas.height = Math.round(cssHeight * dpr);
				this.ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);

				if (!this.simulation) {
					this.simulation = new SnowSimulationState(cssWidth, cssHeight, {
						maxAccumulation: SNOW_MAX_ACCUMULATION,
					});
				} else {
					this.simulation.resize(cssWidth, cssHeight);
				}

				this.rebuildGradient();
				this.drawFrame(!this.reducedMotion);
			};

			updateSize();

			if (typeof ResizeObserver !== 'undefined') {
				this.resizeObserver = new ResizeObserver(() => updateSize());
				this.resizeObserver.observe(canvas);
			}

			this.syncAnimationState();
		});
	}

	private cleanupCanvas(): void {
		this.stopLoop();
		this.resizeObserver?.disconnect();
		this.resizeObserver = null;
		this.ctx = null;
		this.driftGradient = null;
	}

	private rebuildGradient(): void {
		const ctx = this.ctx;
		const sim = this.simulation;
		if (!ctx || !sim || sim.height <= 0) {
			this.driftGradient = null;
			return;
		}

		const gradient = ctx.createLinearGradient(0, sim.height - sim.maxAcc, 0, sim.height);
		if (this.darkTheme) {
			gradient.addColorStop(0, 'rgba(255, 255, 255, 0.925)');
			gradient.addColorStop(1, 'rgba(200, 226, 255, 0.86)');
		} else {
			gradient.addColorStop(0, 'rgba(224, 240, 255, 0.82)');
			gradient.addColorStop(1, 'rgba(188, 218, 245, 0.90)');
		}
		this.driftGradient = gradient;
	}

	private syncAnimationState(): void {
		this.stopLoop();
		if (!this.ctx || !this.simulation || !this.active() || document.hidden) {
			return;
		}
		if (this.reducedMotion) {
			this.drawFrame(false);
			return;
		}

		this.ngZone.runOutsideAngular(() => {
			this.lastFrameMs = performance.now();
			const tick = (now: number): void => {
				if (document.hidden || !this.ctx || !this.simulation || !this.active()) {
					this.rafId = null;
					return;
				}
				const dt = (now - this.lastFrameMs) / 1000;
				this.lastFrameMs = now;
				this.simulation.step(dt);
				this.drawFrame(true);
				this.rafId = requestAnimationFrame(tick);
			};
			this.rafId = requestAnimationFrame(tick);
		});
	}

	private stopLoop(): void {
		if (this.rafId !== null) {
			cancelAnimationFrame(this.rafId);
			this.rafId = null;
		}
	}

	private drawFrame(drawFlakes: boolean): void {
		const ctx = this.ctx;
		const sim = this.simulation;
		if (!ctx || !sim || sim.width <= 0 || sim.height <= 0) {
			return;
		}

		const width = sim.width;
		const height = sim.height;
		const dark = this.darkTheme;

		ctx.clearRect(0, 0, width, height);
		ctx.save();

		if (drawFlakes) {
			const haloColor = dark ? '#CCE6FF' : '#7AAEDB';
			const haloAlphaScale = dark ? 0.32 : 0.58;
			const coreColor = dark ? '#FFFFFF' : '#EEF6FF';

			for (let i = 0; i < sim.flakeCount; i++) {
				const alpha = sim.flakeAlpha(i);
				if (alpha <= 0.005) {
					continue;
				}
				const x = sim.flakeX[i];
				const y = sim.flakeY[i];
				const r = sim.flakeRadius[i];

				ctx.globalAlpha = alpha * haloAlphaScale;
				ctx.fillStyle = haloColor;
				ctx.beginPath();
				ctx.arc(x, y, r * 1.55, 0, Math.PI * 2);
				ctx.fill();

				ctx.globalAlpha = alpha;
				ctx.fillStyle = coreColor;
				ctx.beginPath();
				ctx.arc(x, y, r, 0, Math.PI * 2);
				ctx.fill();
			}
		}

		// Snowdrift polygon & crest line
		const binCount = sim.binCount;
		if (binCount >= 2) {
			const stepX = width / (binCount - 1);
			const heights = sim.snowHeights;

			ctx.globalAlpha = 1;
			ctx.beginPath();
			const firstY = height - heights[0];
			ctx.moveTo(0, firstY);

			for (let b = 0; b < binCount - 1; b++) {
				const x0 = b * stepX;
				const y0 = height - heights[b];
				const x1 = (b + 1) * stepX;
				const y1 = height - heights[b + 1];
				ctx.quadraticCurveTo(x0, y0, (x0 + x1) * 0.5, (y0 + y1) * 0.5);
			}

			const lastY = height - heights[binCount - 1];
			ctx.lineTo(width, lastY);
			ctx.lineTo(width, height);
			ctx.lineTo(0, height);
			ctx.closePath();

			if (this.driftGradient) {
				ctx.fillStyle = this.driftGradient;
				ctx.fill();
			}

			// Soft crest stroke along the top contour
			ctx.beginPath();
			ctx.moveTo(0, firstY);
			for (let b = 0; b < binCount - 1; b++) {
				const x0 = b * stepX;
				const y0 = height - heights[b];
				const x1 = (b + 1) * stepX;
				const y1 = height - heights[b + 1];
				ctx.quadraticCurveTo(x0, y0, (x0 + x1) * 0.5, (y0 + y1) * 0.5);
			}
			ctx.lineTo(width, lastY);
			ctx.strokeStyle = dark ? 'rgba(255, 255, 255, 0.60)' : 'rgba(116, 166, 212, 0.68)';
			ctx.lineWidth = 1.3;
			ctx.lineCap = 'round';
			ctx.lineJoin = 'round';
			ctx.stroke();
		}

		ctx.restore();
	}
}
