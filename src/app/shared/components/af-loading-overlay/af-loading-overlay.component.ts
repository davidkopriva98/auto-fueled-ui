import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
	selector: 'app-af-loading-overlay',
	imports: [MatProgressSpinnerModule],
	templateUrl: './af-loading-overlay.component.html',
	styleUrl: './af-loading-overlay.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AfLoadingOverlayComponent {
	readonly active = input(false, { transform: booleanAttribute });
	readonly message = input<string>();
}
