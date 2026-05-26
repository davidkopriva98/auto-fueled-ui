import { TextFieldModule } from '@angular/cdk/text-field';
import { Component, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';

import { RouteToDrivingLocationsService } from '../../../map/services/route-to-driving-locations.service';
import { DateFnsPipe } from '../../../pipes/date-fns.pipe';
import { hydrateRouteMap, updateRouteSummary } from '../../../routes/helpers/route-name-utils';
import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { AfTitleComponent } from '../../../shared/components/af-title/af-title.component';
import { InputDrivingLocationComponent } from '../../components/input-driving-location/input-driving-location.component';
import { InputDrivingModeComponent } from '../../components/input-driving-mode/input-driving-mode.component';
import { GenericEdit } from '../../helpers/generic-edit';

import { AfLoadingOverlayComponent } from '../../../shared/components/af-loading-overlay/af-loading-overlay.component';

@Component({
	selector: 'app-edit-driving-data',
	templateUrl: './edit-driving-data-view.component.html',
	styleUrls: ['./edit-driving-data-view.component.scss'],
	imports: [
		MtxLoaderModule,
		InputDrivingLocationComponent,
		InputDrivingModeComponent,
		MatFormFieldModule,
		TextFieldModule,
		MatInputModule,
		ReactiveFormsModule,
		MatButtonModule,
		MatIconModule,
		DateFnsPipe,
		MatSnackBarModule,
		MatBottomSheetModule,
		AfGridComponent,
		MatProgressSpinner,
		AfCardComponent,
		AfTitleComponent,
		AfLoadingOverlayComponent,
	],
	host: { class: 'selected-vehicle-page', '[class.selected-vehicle-page--flex]': 'dataLoading()' },
})
export class EditDrivingDataViewComponent extends GenericEdit {
	selectedDrivingModes: string[] = [];

	protected routeToDrivingLocations = inject(RouteToDrivingLocationsService);

	private readonly activeRoutes: Map<string, number>;

	constructor() {
		super();

		if (
			this.routeToDrivingLocations.citySum > 0 ||
			this.routeToDrivingLocations.motorwaySum > 0 ||
			this.routeToDrivingLocations.ruralSum > 0
		) {
			this.consumptionForm.controls.cityDriving.setValue(
				(this.consumptionForm.value.cityDriving ?? 0) + Math.round(this.routeToDrivingLocations.citySum / 1000),
			);
			this.consumptionForm.controls.motorwayDriving.setValue(
				(this.consumptionForm.value.motorwayDriving ?? 0) + Math.round(this.routeToDrivingLocations.motorwaySum / 1000),
			);
			this.consumptionForm.controls.ruralDriving.setValue(
				(this.consumptionForm.value.ruralDriving ?? 0) + Math.round(this.routeToDrivingLocations.ruralSum / 1000),
			);
			this.routeToDrivingLocations.reset();
		}

		this.activeRoutes = hydrateRouteMap(this.consumptionForm.value.description ?? '');
	}

	override save(): void {
		if (this.consumptionForm.valid && !this.hasErrors()) {
			this.savingInProgress.set(true);
			this.updateConsumption();
		} else {
			const errors = this.consumptionForm.errors ?? 'vsota kilometrov';
			console.error(errors);
			this.snackbar.open(`Prisotne so napake`, 'OK');
		}
	}

	combineDescriptions(newDescription: string): void {
		this.consumptionForm.controls.description.setValue(updateRouteSummary(this.activeRoutes, newDescription));
	}

	protected override convertConsumptionToData(): void {
		this.convertTypes.convertConsumptionToFormGroup(this.consumption(), this.consumptionForm);
		this.convertTypes.convertConsumptionToDrivingModes(this.consumption(), this.selectedDrivingModes);
		this.consumptionForm.controls.description.setValue(this.consumption().description ?? null);
		setTimeout(() => this.loadingData.set(false), 300);
	}
}
