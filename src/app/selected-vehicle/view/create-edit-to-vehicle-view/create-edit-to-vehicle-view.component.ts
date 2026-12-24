import { ChangeDetectionStrategy, Component, effect, inject, input, numberAttribute } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map, of, startWith, switchMap } from 'rxjs';

import { AfNavbarComponent } from '../../../components/af-navbar/af-navbar.component';
import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { SelectedVehiclePropertiesDirective } from '../../directives/selected-vehicle-properties.directive';
import { SelectedVehicleService } from '../../services/selected-vehicle.service';

@Component({
	selector: 'app-create-edit-to-vehicle-view',
	imports: [AfCardComponent, AfNavbarComponent, RouterOutlet],
	templateUrl: './create-edit-to-vehicle-view.component.html',
	styleUrl: './create-edit-to-vehicle-view.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'page-column' },
})
export class CreateEditToVehicleViewComponent extends SelectedVehiclePropertiesDirective {
	readonly vehicleId = input<number | undefined, unknown>(undefined, {
		transform: (value) => (value !== undefined && value !== null ? numberAttribute(value) : undefined),
	});
	private readonly route = inject(ActivatedRoute);
	private readonly router = inject(Router);
	private readonly selectedVehicleService = inject(SelectedVehicleService);

	protected readonly pageTitle = toSignal(
		this.router.events.pipe(
			filter((event) => event instanceof NavigationEnd),
			startWith(null),
			switchMap(() => {
				let current: ActivatedRoute = this.route;
				while (current.firstChild) {
					current = current.firstChild;
				}
				while (current !== this.route && !current.snapshot?.title && current.parent) {
					current = current.parent;
				}
				return current.title ?? of(undefined);
			}),
			map((title) => title?.replace(/\s*-\s*Autofueled$/i, '') ?? ''),
		),
		{ initialValue: '' },
	);

	constructor() {
		super();
		effect(() => {
			this.selectedVehicleService.vehicleId.set(this.vehicleId() ?? null);
		});
		this.destroy.onDestroy(() => {
			if (this.selectedVehicleService.vehicleId() === (this.vehicleId() ?? null)) {
				this.selectedVehicleService.vehicleId.set(null);
			}
		});
	}
}
