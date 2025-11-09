import {
	booleanAttribute,
	ChangeDetectionStrategy,
	Component,
	input,
	model,
	output,
	ViewEncapsulation,
} from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

import { rotate } from '../../../animations/animations';

@Component({
	selector: 'app-af-title',
	imports: [MatIconButton, MatIcon],
	templateUrl: './af-title.component.html',
	styleUrl: './af-title.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	encapsulation: ViewEncapsulation.None,
	host: {
		class: 'af-title',
	},
	animations: [rotate],
})
export class AfTitleComponent {
	readonly title = input.required<string>();
	readonly showToggle = input(false, { transform: booleanAttribute });
	readonly showMagic = input(false, { transform: booleanAttribute });
	readonly showAdd = input(false, { transform: booleanAttribute });
	readonly disabled = input(false, { transform: booleanAttribute });
	readonly toggled = model<boolean>(false);
	readonly addClicked = output();
	readonly magicClicked = output();
}
