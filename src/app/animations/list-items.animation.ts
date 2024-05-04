import {
	animate,
	animateChild,
	AnimationTriggerMetadata,
	query,
	stagger,
	style,
	transition,
	trigger,
} from '@angular/animations';

export const ITEMS_ANIMATION = trigger('items', [
	transition(':enter', [
		style({ transform: 'scale(0.5)', opacity: 0 }),
		animate('1s cubic-bezier(.8, -0.6, 0.2, 1.5)', style({ transform: 'scale(1)', opacity: 1 })),
	]),
	transition(':leave', [
		style({ transform: 'scale(1)', opacity: 1, height: '*' }),
		animate(
			'1s cubic-bezier(.8, -0.6, 0.2, 1.5)',
			style({
				transform: 'scale(0.5)',
				opacity: 0,
				height: '0px',
				margin: '0px',
			}),
		),
	]),
]);

export function LIST_ANIMATION_WITH_LEAVE(delay = 200): AnimationTriggerMetadata {
	return trigger('list', [
		transition(':enter', [query('@items', stagger(delay, animateChild()))]),
		transition(':leave', [query('@items', stagger(delay, animateChild()))]),
	]);
}

export function LIST_ANIMATION(delay = 200): AnimationTriggerMetadata {
	return trigger('list', [transition(':enter', [query('@items', stagger(delay, animateChild()))])]);
}

export const PREVENT_ANIMATION: AnimationTriggerMetadata = trigger('preventAnim', [transition('* => *', [])]);
