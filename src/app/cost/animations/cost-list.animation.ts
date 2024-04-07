import { animateChild, AnimationTriggerMetadata, query, stagger, transition, trigger } from '@angular/animations';

export function costListAnimation(delay = 200): AnimationTriggerMetadata {
	return trigger('costList', [
		transition(':enter', [
			query('@fadeInExpand, @fadeOutCollapse', animateChild(), { optional: true }),
			query('@items', stagger(delay, animateChild()), { optional: true }),
		]),
		transition(':leave', []),
	]);
}
