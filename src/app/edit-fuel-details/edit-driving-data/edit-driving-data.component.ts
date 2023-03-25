import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { ConsumptionRestApiService } from '../../services/consumption-rest-api.service';
import { Consumption } from '../../entities/consumption';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ConsumptionForm } from '../../entities/consumption-form';
import { ConvertTypesService } from '../services/convert-types.service';
import { UserService } from '../../services/user.service';

@Component({
	selector: 'app-edit-driving-data',
	templateUrl: './edit-driving-data.component.html',
	styleUrls: ['./edit-driving-data.component.scss'],
})
export class EditDrivingDataComponent implements OnInit {
	consumption?: Consumption;
	selectedDrivingModes: string[] = [];
	sliderHasErrors = false;
	loading = true;
	consumptionForm = new FormGroup<ConsumptionForm>({
		trip: new FormControl(null),
		start: new FormControl(null),
		end: new FormControl(null),
		consumption: new FormControl({ value: null, disabled: true }),
		date: new FormControl(null, { validators: [Validators.required] }),
		motorwayDriving: new FormControl(null),
		cityDriving: new FormControl(null),
		ruralDriving: new FormControl(null),
		stuckInQueues: new FormControl(false, { nonNullable: true }),
		ecoDriving: new FormControl(false, { nonNullable: true }),
		spiritedDriving: new FormControl(false, { nonNullable: true }),
		normalDriving: new FormControl(false, { nonNullable: true }),
		description: new FormControl(null),
		firstFuel: new FormControl(false, { nonNullable: true }),
	});
	private consumptionId?: number;
	private vehicleId?: number;

	constructor(
		private route: ActivatedRoute,
		private location: Location,
		private consumptionApi: ConsumptionRestApiService,
		private snackbar: MatSnackBar,
		private convertTypes: ConvertTypesService,
		private user: UserService
	) {}

	ngOnInit(): void {
		this.route.paramMap.subscribe((param) => {
			if (param.has('vehicleId') && param.has('consumptionId')) {
				this.vehicleId = +param.get('vehicleId')!;
				this.consumptionId = +param.get('consumptionId')!;

				this.getConsumption();
			} else {
				console.error('Route has no vehicle or consumption id.');
				this.snackbar.open('Nekaj je bilo narobe.');
				this.location.back();
			}
		});
	}

	save(): void {
		if (this.consumptionForm.valid && !this.sliderHasErrors) {
			this.updateConsumption();
		} else {
			let errors = this.consumptionForm.errors ?? 'vsota kilometrov';
			this.snackbar.open(`Prisotne so napake: ${errors}`, 'OK');
		}
	}

	private updateConsumption(): void {
		const updatedConsumption = this.convertTypes.convertFormGroupToConsumption(
			this.consumptionForm,
			this.consumption!,
			this.user.email!
		);
		console.log(updatedConsumption);
		this.consumptionApi.updateConsumption(this.vehicleId!, updatedConsumption).subscribe({
			next: () => {
				this.snackbar.open('Uspešno posodobljeno!', 'OK');
				this.location.back();
			},
			error: (err) => {
				this.snackbar.open(`Napaka med posodobljanjem porabe (${err.status})`, 'OK');
				console.error('Error while updating consumption', err);
				this.location.back();
			},
		});
	}

	private getConsumption(): void {
		this.consumptionApi.getConsumptionsById(this.vehicleId!, this.consumptionId!).subscribe({
			next: (response) => {
				this.consumption = response;
				this.convertTypes.convertConsumptionToFormGroup(this.consumption, this.consumptionForm);
				this.convertTypes.convertConsumptionToDrivingModes(this.consumption, this.selectedDrivingModes);
				setTimeout(() => (this.loading = false), 300);
			},
			error: (err) => {
				this.location.back();
				this.snackbar.open(`Napaka med pridobivanjem porabe (${err.status})`, 'OK');
				console.error('Error while getting consumption', err);
			},
		});
	}
}
