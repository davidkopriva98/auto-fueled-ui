import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Location, NgIf } from '@angular/common';
import { ConsumptionRestApiService } from '../../services/consumption-rest-api.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ConvertTypesService } from '../services/convert-types.service';
import { UserService } from '../../services/user.service';
import { GenericEdit } from '../helpers/generic-edit';
import { DateFnsPipe } from '../../pipes/date-fns.pipe';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { TextFieldModule } from '@angular/cdk/text-field';
import { MatFormFieldModule } from '@angular/material/form-field';
import { InputDrivingModeComponent } from '../components/input-driving-mode/input-driving-mode.component';
import { InputDrivingLocationComponent } from '../components/input-driving-location/input-driving-location.component';
import { LabelManageComponent } from '../../components/label-manage/label-manage.component';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';

@Component({
	selector: 'app-edit-driving-data',
	templateUrl: './edit-driving-data.component.html',
	styleUrls: ['./edit-driving-data.component.scss'],
	standalone: true,
	imports: [
		NavBarComponent,
		NgIf,
		MtxLoaderModule,
		LabelManageComponent,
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
	],
})
export class EditDrivingDataComponent extends GenericEdit implements OnInit {
	selectedDrivingModes: string[] = [];
	sliderHasErrors = false;

	constructor(
		route: ActivatedRoute,
		location: Location,
		consumptionApi: ConsumptionRestApiService,
		snackbar: MatSnackBar,
		convertTypes: ConvertTypesService,
		user: UserService
	) {
		super(route, location, consumptionApi, snackbar, convertTypes, user);
	}

	save(): void {
		if (this.consumptionForm!.valid && !this.sliderHasErrors) {
			this.savingInProgress.set(true);
			this.updateConsumption();
		} else {
			let errors = this.consumptionForm!.errors ?? 'vsota kilometrov';
			this.snackbar.open(`Prisotne so napake: ${errors}`, 'OK');
		}
	}

	protected override convertConsumptionToData(): void {
		this.convertTypes.convertConsumptionToFormGroup(this.consumption!, this.consumptionForm!);
		this.convertTypes.convertConsumptionToDrivingModes(this.consumption!, this.selectedDrivingModes);
		this.consumptionForm.controls.description.setValue(this.consumption!.description ?? null);
		setTimeout(() => this.loadingData.set(false), 300);
	}
}
