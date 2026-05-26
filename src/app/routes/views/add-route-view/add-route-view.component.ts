import { DecimalPipe, Location, NgOptimizedImage } from '@angular/common';
import {
	ChangeDetectionStrategy,
	Component,
	computed,
	effect,
	inject,
	input,
	numberAttribute,
	signal,
	untracked,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
	AbstractControl,
	FormControl,
	FormGroup,
	FormsModule,
	ReactiveFormsModule,
	ValidationErrors,
	Validators,
} from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';
import { MatSuffix } from '@angular/material/form-field';
import { MatError, MatFormField, MatHint, MatInput, MatLabel } from '@angular/material/input';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { firstValueFrom } from 'rxjs';

import { BaseComponent } from '../../../helpers/base-component';
import { OpenLayersMapComponent } from '../../../map/components/open-layers-map/open-layers-map.component';
import { GhRoute } from '../../../map/entities/gh-route';
import { LatLong } from '../../../map/entities/lat-lon';
import { MapRestApiService } from '../../../map/services/map-rest-api.service';
import { AfDrivingLocationsComponent } from '../../../shared/components/af-driving-locations/af-driving-locations.component';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { AfNavbarService } from '../../../shared/services/af-navbar.service';
import { AddRouteStep } from '../../entities/enums/add-route-step';
import { Route } from '../../entities/route';
import { RouteForm } from '../../entities/route-form';
import { RoutesRestApiService } from '../../services/routes-rest-api.service';

@Component({
	selector: 'app-manage-route-view',
	imports: [
		AfGridComponent,
		MatProgressSpinner,
		MatButtonToggleGroup,
		MatButtonToggle,
		FormsModule,
		OpenLayersMapComponent,
		MatButton,
		NgOptimizedImage,
		DecimalPipe,
		MatError,
		MatFormField,
		MatHint,
		MatInput,
		MatLabel,
		ReactiveFormsModule,
		AfDrivingLocationsComponent,
		MatSuffix,
		MatSnackBarModule,
	],
	templateUrl: './add-route-view.component.html',
	styleUrl: './add-route-view.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'selected-vehicle-page selected-vehicle-page--flex' },
})
export class AddRouteViewComponent extends BaseComponent {
	readonly temporary = input(NaN, { transform: numberAttribute });
	private snackBar = inject(MatSnackBar);
	readonly step = signal<AddRouteStep>(AddRouteStep.START_FINISH_SELECT);
	readonly loading = computed(() => false);
	readonly locationPointType = signal('start');
	readonly startPoint = signal<LatLong | undefined>(undefined);
	readonly endPoint = signal<LatLong | undefined>(undefined);
	readonly waypointPoint = signal<LatLong | undefined>(undefined);
	readonly points = computed<LatLong[]>(() => {
		const points: LatLong[] = [];
		if (this.startPoint()) {
			points.push(this.startPoint()!);
		}
		if (this.endPoint()) {
			points.push(this.endPoint()!);
		}
		if (this.waypointPoint()) {
			points.push(this.waypointPoint()!);
		}
		return points;
	});
	readonly routes = signal<GhRoute[]>([]);
	readonly selectedRoute = signal<GhRoute | undefined>(undefined);
	routeForm = new FormGroup<RouteForm>(
		{
			startLocation: new FormControl<string>('', {
				nonNullable: true,
				validators: [Validators.required, Validators.maxLength(128)],
			}),
			endLocation: new FormControl<string>('', {
				nonNullable: true,
				validators: [Validators.required, Validators.maxLength(128)],
			}),
			description: new FormControl<string>('', {
				nonNullable: true,
				validators: [Validators.maxLength(255)],
			}),
			cityDriving: new FormControl<number>(0, { nonNullable: true, validators: [Validators.required] }),
			motorwayDriving: new FormControl<number>(0, { nonNullable: true, validators: [Validators.required] }),
			ruralDriving: new FormControl<number>(0, { nonNullable: true, validators: [Validators.required] }),
			totalDistance: new FormControl<number>(0, { nonNullable: true, validators: [Validators.required] }),
			graphhopperRouteData: new FormControl<string>('', { nonNullable: true }),
		},
		{ validators: this.distanceValidator },
	);
	protected readonly AddRouteStep = AddRouteStep;
	private afNavbar = inject(AfNavbarService);
	private location = inject(Location);
	private mapApiService = inject(MapRestApiService);
	private routesApiService = inject(RoutesRestApiService);

	constructor() {
		super('medium', 'large');

		this.afNavbar.saveButtonClicked.pipe(takeUntilDestroyed()).subscribe(() => this.saveRoute());

		effect(() => {
			untracked(() => this.afNavbar.disableSaveButton).set(this.step() !== AddRouteStep.ROUTE_DETAILS);
		});
	}

	getRoutes(): void {
		this.mapApiService.getDirections(this.startPoint()!, this.endPoint()!, this.waypointPoint()).subscribe({
			next: (value) => {
				this.routes.set(value.body ?? []);
				this.step.set(AddRouteStep.ROUTE_SELECT);
			},
		});
	}

	saveRoute(): void {
		const newRoute: Route = {
			endLocation: this.routeForm.value.endLocation!,
			startLocation: this.routeForm.value.startLocation!,
			description: this.routeForm.value.description!,
			cityDriving: this.routeForm.value.cityDriving!,
			motorwayDriving: this.routeForm.value.motorwayDriving!,
			ruralDriving: this.routeForm.value.ruralDriving!,
			totalDistance: this.routeForm.value.totalDistance!,
			temporary: !isNaN(this.temporary()),
			points: this.selectedRoute()?.points,
		};
		if (isNaN(this.temporary())) {
			this.routesApiService.createRoute(newRoute).subscribe({
				next: () => {
					this.snackBar.open('Pot uspešno ustvarjena.', 'OK');
					this.location.back();
				},
				error: (err) => {
					this.snackBar.open('Napaka pri shranjevanju poti.', 'OK');
					console.error('Error while saving route', err);
				},
			});
		} else {
			this.routesApiService.createTemporaryRoute(this.temporary(), newRoute).subscribe({
				next: () => {
					this.snackBar.open('Pot uspešno ustvarjena.', 'OK');
					this.location.back();
				},
				error: (err) => {
					this.snackBar.open('Napaka pri shranjevanju poti.', 'OK');
					console.error('Error while saving temporary route', err);
				},
			});
		}
	}

	async proceedToRouteDetailsStep(): Promise<void> {
		if (this.selectedRoute()) {
			this.routeForm.controls.totalDistance.setValue(Math.round(this.selectedRoute()!.distance));
			this.routeForm.controls.cityDriving.setValue(Math.round(this.selectedRoute()!.distances.cityKm));
			this.routeForm.controls.ruralDriving.setValue(Math.round(this.selectedRoute()!.distances.ruralKm));
			this.routeForm.controls.motorwayDriving.setValue(Math.round(this.selectedRoute()!.distances.motorwayKm));

			if (this.startPoint()) {
				const startCity = await this.getCityNameFromCoords(this.startPoint()!);
				this.routeForm.controls.startLocation.setValue(startCity);
			}
			if (this.endPoint()) {
				const endCity = await this.getCityNameFromCoords(this.endPoint()!);
				this.routeForm.controls.endLocation.setValue(endCity);
			}

			this.step.set(AddRouteStep.ROUTE_DETAILS);
		}
	}

	protected handleSelectedPoint(point: LatLong): void {
		if (this.locationPointType() === 'start') {
			this.locationPointType.set('end');
			this.startPoint.set({ ...point, iconPath: '/assets/icons/marker-green-100x100.png' });
		} else if (this.locationPointType() === 'end') {
			this.endPoint.set({ ...point, iconPath: '/assets/icons/marker-blue-100x100.png' });
		} else {
			this.waypointPoint.set({ ...point, iconPath: '/assets/icons/marker-red-100x100.png' });
		}
	}

	private async getCityNameFromCoords(point: LatLong): Promise<string> {
		try {
			const response = await firstValueFrom(
				this.mapApiService.getReverseGeocode(point.latitude!, point.longitude!, 10),
			);
			return response.body?.name ?? '';
		} catch (err) {
			console.error('Could not get city name from location.', err);
			return '';
		}
	}

	private distanceValidator(this: void, control: AbstractControl): ValidationErrors | null {
		const city = control.get('cityDriving');
		const motorway = control.get('motorwayDriving');
		const rural = control.get('ruralDriving');
		const total = control.get('totalDistance');

		const cityVal = +city?.value || 0;
		const motorwayVal = +motorway?.value || 0;
		const ruralVal = +rural?.value || 0;
		const totalVal = +total?.value || 0;

		if (cityVal + motorwayVal + ruralVal > totalVal) {
			const error = { distanceSumExceedsTotal: true };
			city?.setErrors(error);
			motorway?.setErrors(error);
			rural?.setErrors(error);
			total?.setErrors(error);
			city?.markAsTouched();
			motorway?.markAsTouched();
			rural?.markAsTouched();
			total?.markAsTouched();
			return error;
		} else {
			if (city?.hasError('distanceSumExceedsTotal')) {
				city?.setErrors(null);
				city?.markAsTouched();
			}
			if (motorway?.hasError('distanceSumExceedsTotal')) {
				motorway?.setErrors(null);
				motorway?.markAsTouched();
			}
			if (rural?.hasError('distanceSumExceedsTotal')) {
				rural?.setErrors(null);
				rural?.markAsTouched();
			}
			if (total?.hasError('distanceSumExceedsTotal')) {
				total?.setErrors(null);
				total?.markAsTouched();
			}
		}
		return null;
	}
}
