import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ConsumptionForm } from '../../entities/consumption-form';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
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
	loading = true;
	consumption?: Consumption;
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
	protected consumptionId?: number;
	protected vehicleId?: number;

	constructor(
		private route: ActivatedRoute,
		private location: Location,
		private consumptionApi: ConsumptionRestApiService,
		protected snackbar: MatSnackBar,
		protected convertTypes: ConvertTypesService,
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

	protected updateConsumption(): void {
		const updatedConsumption = this.convertTypes.convertFormGroupToConsumption(
			this.consumptionForm!,
			this.consumption!,
			this.user.email!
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

	protected getConsumption(): void {
		this.consumptionApi.getConsumptionsById(this.vehicleId!, this.consumptionId!).subscribe({
			next: (response) => {
				this.consumption = response;
				this.convertConsumptionToData();
			},
			error: (err) => {
				this.location.back();
				this.snackbar.open(`Napaka med pridobivanjem porabe (${err.status})`, 'OK');
				console.error('Error while getting consumption', err);
			},
		});
	}

	protected convertConsumptionToData(): void {}
}
