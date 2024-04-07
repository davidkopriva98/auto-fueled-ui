import {
	animate,
	animation,
	AnimationTriggerMetadata,
	AUTO_STYLE,
	keyframes,
	state,
	style,
	transition,
	trigger,
} from '@angular/animations';

export const slideVertical = trigger('slideVertical', [
	state('*', style({ height: 0, visibility: 'hidden', overflow: 'hidden', padding: 0 })),
	state('show', style({ height: '*' })),
	transition('* => *', [animate('500ms cubic-bezier(0.25, 0.8, 0.25, 1)')]),
]);

export const slideInVertical = trigger('slideInVertical', [
	transition(':enter', [
		style({ top: '-150px' }),
		animate('300ms cubic-bezier(0.25, 0.8, 0.25, 1)', style({ top: 0 })),
	]),
]);

export const slideOutVertical = trigger('slideOutVertical', [
	transition(':leave', [animate('300ms cubic-bezier(0.25, 0.8, 0.25, 1)', style({ top: '-150px' }))]),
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

export const slideInOutV2 = trigger('slideInOut', [
	state('void', style({ height: 0, visibility: 'collapse' })),
	state('*', style({ height: '*' })),
	transition(':enter', animate('300ms ease-out')),
	transition(':leave', animate('300ms ease-out')),
]);

export const rotate = trigger('rotate', [
	state('true', style({ transform: 'rotate(180deg)' })),
	state('false', style({ transform: 'rotate(0deg)' })),
	transition('* <=> *', animate('150ms')),
]);

export function fadeInExpand(animDuration = 400): AnimationTriggerMetadata {
	return trigger('fadeInExpand', [
		transition(
			':enter',
			animation([
				style({ visibility: 'hidden' }),
				animation(
					animate(
						'{{duration}}ms {{delay}}ms',
						keyframes([
							style({
								height: '0',
								opacity: 0,
								visibility: 'hidden',
								overflow: 'hidden',
								easing: 'ease-out',
								offset: 0,
							}),
							style({
								height: AUTO_STYLE,
								opacity: AUTO_STYLE,
								visibility: AUTO_STYLE,
								overflow: 'hidden',
								easing: 'ease-out',
								offset: 1,
							}),
						]),
					),
				),
			]),
			{ params: { duration: animDuration, delay: 0 } },
		),
	]);
}

export function fadeOutCollapse(animDuration = 400): AnimationTriggerMetadata {
	return trigger('fadeOutCollapse', [
		transition(
			':leave',
			[
				animation(
					animate(
						'{{duration}}ms {{delay}}ms',
						keyframes([
							style({
								height: AUTO_STYLE,
								opacity: AUTO_STYLE,
								visibility: AUTO_STYLE,
								overflow: 'hidden',
								easing: 'ease-in',
								offset: 0,
							}),
							style({
								height: '0',
								opacity: 0,
								visibility: 'hidden',
								overflow: 'hidden',
								easing: 'ease-in',
								offset: 1,
							}),
						]),
					),
				),
			],
			{
				params: {
					delay: 0,
					duration: animDuration,
				},
			},
		),
	]);
}

export const expand = trigger('expand', [
	transition(':enter', [
		style({ height: 0, padding: 0, overflow: 'hidden' }),
		animate('300ms ease-out', style({ height: '*', padding: 'revert' })),
	]),
]);

export const collapse = trigger('collapse', [
	transition(':leave', [style({ overflow: 'hidden' }), animate('300ms ease-in', style({ height: '0', padding: '0' }))]),
]);
