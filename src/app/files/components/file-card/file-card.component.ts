import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatCard } from '@angular/material/card';

@Component({
	selector: 'app-file-card',
	standalone: true,
	imports: [MatCard],
	templateUrl: './file-card.component.html',
	styleUrl: './file-card.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FileCardComponent {
	fileName = input.required<string>();
}
