import { animate, style, transition, trigger } from '@angular/animations';

export const skeletonFadeIn = trigger('skeletonFadeIn', [
	transition(':enter', [style({ opacity: 0 }), animate('280ms cubic-bezier(0.4, 0, 0.2, 1)', style({ opacity: 1 }))]),
]);
export const skeletonFadeOut = trigger('skeletonFadeOut', [
	transition(':leave', [style({ opacity: 1 }), animate('280ms cubic-bezier(0.4, 0, 0.2, 1)', style({ opacity: 0 }))]),
]);
