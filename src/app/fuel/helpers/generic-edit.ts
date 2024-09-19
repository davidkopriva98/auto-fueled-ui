import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ConsumptionForm } from '../../entities/consumption-form';
import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { Location } from '@angular/common';
import { ConsumptionRestApiService } from '../../services/consumption-rest-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ConvertTypesService } from '../services/convert-types.service';
import { UserService } from '../../services/user.service';
import { Consumption } from '../../entities/consumption';

@Component({
	template: ``,
	standalone: true,
})
export class GenericEdit implements OnInit {
	@Input({ required: true }) consumptionId!: number;
	@Input({ required: true }) vehicleId!: number;
	@Input({ required: true }) consumption!: Consumption;

	loadingData = signal(true);
	savingInProgress = signal(false);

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
		roofBox: new FormControl(false, { nonNullable: true }),
		description: new FormControl(null),
		firstFuel: new FormControl(false, { nonNullable: true }),
	});
	protected snackbar = inject(MatSnackBar);
	protected convertTypes = inject(ConvertTypesService);
	private location = inject(Location);
	private consumptionApi = inject(ConsumptionRestApiService);
	private user = inject(UserService);

	ngOnInit(): void {
		this.vehicleId = +this.vehicleId;
		this.consumptionId = +this.consumptionId;

		if (!this.vehicleId || !this.consumptionId) {
			console.error('Route has no vehicle or consumption id.');
			this.snackbar.open('Nekaj je bilo narobe.');
			this.location.back();
		}

		this.convertConsumptionToData();
	}

	protected updateConsumption(): void {
		const updatedConsumption = this.convertTypes.convertFormGroupToConsumption(
			this.consumptionForm!,
			this.consumption!,
			this.user.email!,
		);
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

	protected convertConsumptionToData(): void {}
}
