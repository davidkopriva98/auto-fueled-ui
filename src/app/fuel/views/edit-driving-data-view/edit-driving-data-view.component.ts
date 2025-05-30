import { Component, inject } from '@angular/core';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { GenericEdit } from '../../helpers/generic-edit';
import { DateFnsPipe } from '../../../pipes/date-fns.pipe';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { TextFieldModule } from '@angular/cdk/text-field';
import { MatFormFieldModule } from '@angular/material/form-field';
import { InputDrivingModeComponent } from '../../components/input-driving-mode/input-driving-mode.component';
import { InputDrivingLocationComponent } from '../../components/input-driving-location/input-driving-location.component';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { RouteToDrivingLocationsService } from '../../../map/services/route-to-driving-locations.service';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { AfTitleComponent } from '../../../shared/components/af-title/af-title.component';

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
	],
	host: { class: 'selected-vehicle-page', '[class.selected-vehicle-page--flex]': 'loading()' },
})
export class EditDrivingDataViewComponent extends GenericEdit {
	selectedDrivingModes: string[] = [];

	protected routeToDrivingLocations = inject(RouteToDrivingLocationsService);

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
	}

	override save(): void {
		if (this.consumptionForm!.valid && !this.hasErrors()) {
			this.savingInProgress.set(true);
			this.updateConsumption();
		} else {
			let errors = this.consumptionForm!.errors ?? 'vsota kilometrov';
			this.snackbar.open(`Prisotne so napake: ${errors}`, 'OK');
		}
	}

	combineDescriptions(newDescription: string): void {
		if (this.consumptionForm.value.description === null || this.consumptionForm.value.description?.length === 0) {
			this.consumptionForm.controls.description.setValue(newDescription);
		} else {
			this.consumptionForm.controls.description.setValue(
				this.consumptionForm.value.description + ', ' + newDescription,
			);
		}
	}

	protected override convertConsumptionToData(): void {
		this.convertTypes.convertConsumptionToFormGroup(this.consumption()!, this.consumptionForm!);
		this.convertTypes.convertConsumptionToDrivingModes(this.consumption()!, this.selectedDrivingModes);
		this.consumptionForm.controls.description.setValue(this.consumption()!.description ?? null);
		setTimeout(() => this.loadingData.set(false), 300);
	}
}
