import { httpResource } from '@angular/common/http';
import {
	ChangeDetectionStrategy,
	Component,
	computed,
	effect,
	ElementRef,
	inject,
	model,
	output,
	signal,
	untracked,
	viewChild,
	ViewEncapsulation,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatAutocomplete, MatAutocompleteTrigger, MatOption } from '@angular/material/autocomplete';
import { MatFormField, MatInput, MatLabel } from '@angular/material/input';

import { RoutesRestApiService } from '../../services/routes-rest-api.service';

@Component({
	selector: 'app-route-location-filter',
	imports: [MatAutocomplete, MatAutocompleteTrigger, MatFormField, MatInput, MatLabel, MatOption, ReactiveFormsModule],
	templateUrl: './route-location-filter.component.html',
	styleUrl: './route-location-filter.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	encapsulation: ViewEncapsulation.None,
	host: { class: 'route-location-filter' },
})
export class RouteLocationFilterComponent {
	readonly selectedLocationFilter = model<string | undefined>(undefined);
	readonly filterInput = viewChild<ElementRef<HTMLInputElement>>('input');
	selectedLocationControl = new FormControl('');
	readonly filteredRouteLocations = signal<string[]>([]);
	readonly isLoading = output<boolean>();
	private routesApiService = inject(RoutesRestApiService);
	private readonly routeLocationsResource = httpResource<string[]>(() => this.routesApiService.getAllRouteLocationsUrl);
	routeLocations = computed(() => {
		if (this.routeLocationsResource.hasValue()) {
			return this.routeLocationsResource.value()?.sort() ?? [];
		}
		return [];
	});
	constructor() {
		effect(() => {
			if (this.routeLocations().length > 0) {
				untracked(() => this.filteredRouteLocations).set(this.routeLocations().slice());
			}
		});

		effect(() => {
			this.isLoading.emit(this.routeLocationsResource.isLoading());
		});

		this.selectedLocationControl.statusChanges
			.pipe(takeUntilDestroyed())
			.subscribe(() => this.selectedLocationFilter.set(this.selectedLocationControl.value ?? undefined));
	}

	applyFilter(): void {
		const filterValue = this.filterInput()?.nativeElement.value.toLowerCase() ?? '';
		this.filteredRouteLocations.set(this.routeLocations().filter((o) => o.toLowerCase().includes(filterValue)));
	}
}
