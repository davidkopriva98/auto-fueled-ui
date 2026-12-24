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

import { isTwinkleLightsActive } from '../holiday-season';
import { isDarkTheme } from '../holiday-theme';
import { twinkleIntensity } from '../twinkle-intensity';

export { twinkleIntensity };

const BULB_PALETTE = ['#E83A30', '#2EC458', '#3694FF', '#FFC83D'] as const;
const LIGHTS_CANVAS_HEIGHT = 30;
const SOCKET_W = 3.2;
const SOCKET_H = 2.6;
const BULB_RX = 2.7;
const BULB_RY = 4.0;
const GLINT_R = 0.9;
const OUTER_GLOW_R = 11;
const INNER_GLOW_R = 6.5;
const WIRE_TOP_Y = 2;
const REDUCED_MOTION_INTENSITY = 0.85;

interface CachedBulb {
	x: number;
	wireY: number;
	bulbCenterY: number;
	glintX: number;
	glintY: number;
	color: string;
	phase: number;
	freq: number;
}

@Component({
	selector: 'app-christmas-lights',
	templateUrl: './christmas-lights.component.html',
	styleUrl: './christmas-lights.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: {
		'aria-hidden': 'true',
		'[style.display]': 'active() ? "block" : "none"',
	},
})
export class ChristmasLightsComponent {
	protected readonly active = signal(isTwinkleLightsActive());
	private readonly canvasRef = viewChild<ElementRef<HTMLCanvasElement>>('canvas');
	private readonly ngZone = inject(NgZone);
	private readonly destroyRef = inject(DestroyRef);
	private readonly platformId = inject(PLATFORM_ID);

	private rafId: number | null = null;
	private resizeObserver: ResizeObserver | null = null;
	private ctx: CanvasRenderingContext2D | null = null;
	private width = 0;
	private height = 0;
	private swags = 3;
	private ctrlY = 0;
	private bulbs: CachedBulb[] = [];
	private reducedMotion = false;
	private darkTheme = false;
	private startTimeMs = 0;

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
			this.renderCurrentState();
		};
		const onVisibilityChange = (): void => {
			const nextActive = isTwinkleLightsActive();
			if (nextActive !== this.active()) {
				this.ngZone.run(() => this.active.set(nextActive));
			}
			this.darkTheme = isDarkTheme();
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
				const cssHeight = Math.max(0, rect.height || LIGHTS_CANVAS_HEIGHT);
				if (cssWidth === 0 || cssHeight === 0) {
					return;
				}
				const dpr = window.devicePixelRatio || 1;
				canvas.width = Math.round(cssWidth * dpr);
				canvas.height = Math.round(cssHeight * dpr);
				this.ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
				this.width = cssWidth;
				this.height = cssHeight;
				this.rebuildGeometry();
				this.renderCurrentState();
			};

			updateSize();

			if (typeof ResizeObserver !== 'undefined') {
				this.resizeObserver = new ResizeObserver(() => updateSize());
				this.resizeObserver.observe(canvas);
			}

			this.startTimeMs = performance.now();
			this.syncAnimationState();
		});
	}

	private cleanupCanvas(): void {
		this.stopLoop();
		this.resizeObserver?.disconnect();
		this.resizeObserver = null;
		this.ctx = null;
	}

	private rebuildGeometry(): void {
		const width = this.width;
		const height = this.height;
		this.swags = Math.max(3, Math.round(width / 140));
		const wireSagY = height * 0.44;
		this.ctrlY = wireSagY * 2 - WIRE_TOP_Y;

		const bulbCount = this.swags * 4;
		const bulbs = new Array<CachedBulb>(bulbCount);
		for (let i = 0; i < bulbCount; i++) {
			const tGlobal = (i + 0.5) / bulbCount;
			const x = tGlobal * width;
			const t = (tGlobal * this.swags) % 1;
			const oneMinusT = 1 - t;
			const wireY = oneMinusT * oneMinusT * WIRE_TOP_Y + 2 * oneMinusT * t * this.ctrlY + t * t * WIRE_TOP_Y;
			const bulbCenterY = wireY + SOCKET_H + BULB_RY * 0.78;

			bulbs[i] = {
				x,
				wireY,
				bulbCenterY,
				glintX: x - BULB_RX * 0.25,
				glintY: bulbCenterY - BULB_RY * 0.22,
				color: BULB_PALETTE[i % 4],
				phase: i * 1.15,
				freq: 1.6 + (i % 4) * 0.45,
			};
		}
		this.bulbs = bulbs;
	}

	private syncAnimationState(): void {
		this.stopLoop();
		if (!this.ctx || !this.active() || document.hidden) {
			return;
		}
		if (this.reducedMotion) {
			this.drawFrame(null);
			return;
		}

		this.ngZone.runOutsideAngular(() => {
			const tick = (now: number): void => {
				if (document.hidden || !this.ctx || !this.active()) {
					this.rafId = null;
					return;
				}
				const timeSec = (now - this.startTimeMs) / 1000;
				this.drawFrame(timeSec);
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

	private renderCurrentState(): void {
		if (!this.ctx || this.width <= 0 || this.height <= 0) {
			return;
		}
		if (this.reducedMotion) {
			this.drawFrame(null);
		} else {
			this.drawFrame((performance.now() - this.startTimeMs) / 1000);
		}
	}

	private drawFrame(timeSec: number | null): void {
		const ctx = this.ctx;
		if (!ctx || this.width <= 0 || this.height <= 0) {
			return;
		}

		const dark = this.darkTheme;
		const wireColor = dark ? '#4E6B58' : '#2F4A39';
		const socketColor = dark ? '#33473B' : '#24382C';
		const glowAlphaScale = dark ? 1.0 : 0.72;

		ctx.clearRect(0, 0, this.width, this.height);

		// Draw continuous festoon wire across swags
		const swagWidth = this.width / this.swags;
		ctx.save();
		ctx.strokeStyle = wireColor;
		ctx.lineWidth = 1.4;
		ctx.lineCap = 'round';
		ctx.beginPath();
		ctx.moveTo(0, WIRE_TOP_Y);
		for (let s = 0; s < this.swags; s++) {
			const startX = s * swagWidth;
			const midX = startX + swagWidth * 0.5;
			const endX = startX + swagWidth;
			ctx.quadraticCurveTo(midX, this.ctrlY, endX, WIRE_TOP_Y);
		}
		ctx.stroke();

		// Draw bulbs with layered glow halos, sockets, ovals, and filament glints
		for (const bulb of this.bulbs) {
			const intensity = timeSec === null ? REDUCED_MOTION_INTENSITY : twinkleIntensity(timeSec, bulb.phase, bulb.freq);

			// Outer glow halo
			ctx.globalAlpha = 0.16 * intensity * glowAlphaScale;
			ctx.fillStyle = bulb.color;
			ctx.beginPath();
			ctx.arc(bulb.x, bulb.bulbCenterY, OUTER_GLOW_R * (0.85 + 0.25 * intensity), 0, Math.PI * 2);
			ctx.fill();

			// Inner glow halo
			ctx.globalAlpha = 0.32 * intensity * glowAlphaScale;
			ctx.beginPath();
			ctx.arc(bulb.x, bulb.bulbCenterY, INNER_GLOW_R * (0.9 + 0.18 * intensity), 0, Math.PI * 2);
			ctx.fill();

			// Socket
			ctx.globalAlpha = 1;
			ctx.fillStyle = socketColor;
			ctx.fillRect(bulb.x - SOCKET_W * 0.5, bulb.wireY - 0.5, SOCKET_W, SOCKET_H);

			// Bulb oval
			ctx.globalAlpha = 0.45 + 0.55 * intensity;
			ctx.fillStyle = bulb.color;
			ctx.beginPath();
			ctx.ellipse(bulb.x, bulb.bulbCenterY, BULB_RX, BULB_RY, 0, 0, Math.PI * 2);
			ctx.fill();

			// Filament glint
			ctx.globalAlpha = 0.35 + 0.55 * intensity;
			ctx.fillStyle = '#FFFFFF';
			ctx.beginPath();
			ctx.arc(bulb.glintX, bulb.glintY, GLINT_R, 0, Math.PI * 2);
			ctx.fill();
		}

		ctx.restore();
	}
}
