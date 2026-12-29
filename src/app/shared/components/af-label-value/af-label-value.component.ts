import { NgTemplateOutlet } from '@angular/common';
import {
	booleanAttribute,
	ChangeDetectionStrategy,
	Component,
	computed,
	inject,
	input,
	ViewEncapsulation,
} from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { ActivatedRoute, Router, RouterLink, UrlTree } from '@angular/router';

@Component({
	selector: 'app-af-label-value',
	imports: [MatIcon, NgTemplateOutlet, RouterLink],
	templateUrl: './af-label-value.component.html',
	styleUrl: './af-label-value.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	encapsulation: ViewEncapsulation.None,
	host: {
		class: 'af-label-value',
		'[style.gap]': 'gapStyle()',
		'[class.is-clickable]': 'link() !== undefined',
		'(click)': 'navigate()',
	},
})
export class AfLabelValueComponent {
	readonly iconName = input<string>();
	readonly label = input<string>();
	readonly value = input<string | number>();
	readonly unit = input<string>();
	readonly gap = input<'none' | 'small' | 'medium' | 'large' | 'extra-large' | 'half-ch'>('small');
	readonly fillIcon = input(false, { transform: booleanAttribute });
	readonly colourIcon = input<string>();

	readonly gapStyle = computed(() => `var(--af-gap-${this.gap()})`);
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	readonly link = input<any[] | string | UrlTree | undefined>(undefined);

	private router = inject(Router);
	private route = inject(ActivatedRoute);
	navigate() {
		const url = this.link();
		if (!url) {
			return;
		}

		if (Array.isArray(url)) {
			void this.router.navigate(url, { relativeTo: this.route });
		} else {
			void this.router.navigateByUrl(url);
		}
	}
}
