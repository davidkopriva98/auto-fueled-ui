import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, Signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';
import { GHRoute } from '../../entities/GHRoute';
import { BehaviorSubject } from 'rxjs';
import { fadeInOut } from '../../../animations/animations';

@Component({
	selector: 'app-route-select',
	standalone: true,
	imports: [MatButton, MatButtonToggle, MatButtonToggleGroup],
	templateUrl: './route-select.component.html',
	styleUrl: './route-select.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	animations: [fadeInOut],
})
export class RouteSelectComponent {
	@Input({ required: true }) routes!: Signal<GHRoute[]>;
	@Input({ required: true }) previewRoute!: BehaviorSubject<number | undefined>;

	@Output() routeSelected = new EventEmitter<unknown>();
}
