import { animate, state, style, transition, trigger } from '@angular/animations';

export const slideVertical = trigger('slideVertical', [
	state('*', style({ height: 0, visibility: 'hidden', overflow: 'hidden', padding: 0 })),
	state('show', style({ height: '*' })),
	transition('* => *', [animate('500ms cubic-bezier(0.25, 0.8, 0.25, 1)')]),
]);

export const fadeSlideInOut = trigger('fadeSlideInOut', [
	state('void', style({ opacity: 0, height: 0 })),
	transition(':enter, :leave', [animate(500)]),
]);

export const fadeInOut = trigger('fadeInOut', [
	state('void', style({ opacity: 0 })),
	transition(':enter, :leave', [animate(300)]),
]);

export const slideInOut = trigger('slideInOut', [
	state('void', style({ height: 0, padding: 0, visibility: 'collapse' })),
	state('*', style({ height: '*' })),
	transition(':enter', animate('300ms ease-out')),
	transition(':leave', animate('300ms ease-out')),
]);

export const rotate = trigger('rotate', [
	state('true', style({ transform: 'rotate(180deg)' })),
	state('false', style({ transform: 'rotate(0deg)' })),
	transition('* <=> *', animate('150ms')),
]);
