import { Location } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { computed, Directive, effect, inject, input, numberAttribute, signal, untracked } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';

import { Consumption } from '../../entities/consumption';
import { ConsumptionForm } from '../../entities/consumption-form';
import { BaseComponent } from '../../helpers/base-component';
import { AllConsumptionService } from '../../services/all-consumption.service';
import { ConsumptionRestApiService } from '../../services/consumption-rest-api.service';
import { UserService } from '../../services/user.service';
import { AfNavbarService } from '../../shared/services/af-navbar.service';
import { Gap } from '../../shared/types/gap.type';
import { ConvertTypesService } from '../services/convert-types.service';

@Directive()
export class GenericEdit extends BaseComponent {
	readonly consumptionId = input.required({ transform: (v) => numberAttribute(v) });
	readonly vehicleId = input.required({ transform: (v: string) => numberAttribute(v, -1) });
	readonly consumption = input.required<Consumption>();
	readonly loadingData = signal(true);
	readonly savingInProgress = signal(false);
	readonly hasErrors = signal(false);
	readonly dataLoading = computed(() => this.loadingData() || this.hasErrors());
	readonly loading = computed(() => this.dataLoading() || this.savingInProgress());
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
	readonly innerCardPadding = computed<Gap>(() => (this.deviceSize.isHandset() ? 'small' : 'medium'));
	protected snackbar = inject(MatSnackBar);
	protected convertTypes = inject(ConvertTypesService);
	private location = inject(Location);
	private consumptionApi = inject(ConsumptionRestApiService);
	private userService = inject(UserService);
	private afNavbar = inject(AfNavbarService);
	private allConsumptionService = inject(AllConsumptionService);

	constructor() {
		super('medium', 'large');

		effect(() => {
			this.convertConsumptionToData();
		});

		effect(() => {
			untracked(() => this.afNavbar.disableSaveButton).set(
				this.loadingData() || this.savingInProgress() || this.hasErrors(),
			);
		});

		this.afNavbar.saveButtonClicked.pipe(takeUntilDestroyed()).subscribe(() => this.save());
	}

	protected updateConsumption(): void {
		const updatedConsumption = this.convertTypes.convertFormGroupToConsumption(
			this.consumptionForm,
			this.consumption(),
			this.userService.user!.email,
		);
		this.consumptionApi.updateConsumption(this.vehicleId(), updatedConsumption).subscribe({
			next: () => {
				this.snackbar.open('Uspešno posodobljeno!', 'OK');
				this.allConsumptionService.resetForVehicle(this.vehicleId());
				setTimeout(() => this.location.back());
			},
			error: (err: HttpErrorResponse) => {
				this.snackbar.open(`Napaka med posodobljanjem porabe (${err.status})`, 'OK');
				console.error('Error while updating consumption', err);
				this.location.back();
			},
		});
	}

	protected convertConsumptionToData(): void {
		//Needs to be overridden
	}

	protected save(): void {
		//Needs to be overridden
	}
}
