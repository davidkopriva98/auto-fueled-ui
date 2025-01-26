import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ConsumptionForm } from '../../entities/consumption-form';
import { Directive, effect, inject, input, numberAttribute, signal } from '@angular/core';
import { Location } from '@angular/common';
import { ConsumptionRestApiService } from '../../services/consumption-rest-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ConvertTypesService } from '../services/convert-types.service';
import { UserService } from '../../services/user.service';
import { Consumption } from '../../entities/consumption';
import { BaseComponent } from '../../helpers/base-component';
import { PageMode } from '../../helpers/page-mode.enum';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavBarPropertiesService } from '../../services/nav-bar-properties.service';

@Directive()
export class GenericEdit extends BaseComponent {
	consumptionId = input.required({ transform: (v) => numberAttribute(v) });
	vehicleId = input.required({ transform: (v: string) => numberAttribute(v, -1) });
	consumption = input.required<Consumption>();

	loadingData = signal(true);
	savingInProgress = signal(false);
	hasErrors = signal(false);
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
	protected subtitle = signal<string | undefined>(undefined);
	protected pageMode = signal<PageMode | undefined>(undefined);
	protected snackbar = inject(MatSnackBar);
	protected convertTypes = inject(ConvertTypesService);
	private location = inject(Location);
	private consumptionApi = inject(ConsumptionRestApiService);
	private user = inject(UserService);
	private navBarProperties = inject(NavBarPropertiesService);

	constructor() {
		super();

		effect(
			() => {
				if (this.vehicleId() && this.subtitle() && this.pageMode()) {
					this.pageProperties.set({
						title: this.subtitle()!,
						forceHide: true,
						mode: 'vehicle-details',
						vehicleId: this.vehicleId(),
						pageMode: this.pageMode()!,
						consumptionId: this.consumptionId(),
					});
				}
			},
			{ allowSignalWrites: true },
		);

		effect(() => {
			this.convertConsumptionToData();
		});

		this.navBarProperties.onSaveButtonClick.pipe(takeUntilDestroyed()).subscribe(() => this.save());

		effect(
			() => {
				this.navBarProperties.disableSaveButton.set(this.loadingData() || this.savingInProgress() || this.hasErrors());
			},
			{ allowSignalWrites: true },
		);
	}

	protected updateConsumption(): void {
		const updatedConsumption = this.convertTypes.convertFormGroupToConsumption(
			this.consumptionForm!,
			this.consumption()!,
			this.user.email!,
		);
		this.consumptionApi.updateConsumption(this.vehicleId(), updatedConsumption).subscribe({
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

	protected save(): void {}
}
