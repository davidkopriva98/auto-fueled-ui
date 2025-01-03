import { Component, inject, signal } from '@angular/core';
import { NgIf } from '@angular/common';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { CalculateConsumptionService } from '../../services/calculate-consumption.service';
import { GenericEdit } from '../helpers/generic-edit';
import { ReactiveFormsModule, Validators } from '@angular/forms';
import { fadeSlideInOut } from '../../animations/animations';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { LabelManageComponent } from '../../components/label-manage/label-manage.component';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { PageMode } from '../../helpers/page-mode.enum';

@Component({
    selector: 'app-edit-kilometres',
    templateUrl: './edit-kilometres.component.html',
    styleUrls: ['./edit-kilometres.component.scss'],
    animations: [fadeSlideInOut],
    imports: [
        NavBarComponent,
        NgIf,
        MtxLoaderModule,
        ReactiveFormsModule,
        LabelManageComponent,
        MatFormFieldModule,
        MatInputModule,
        MatIconModule,
        MatSlideToggleModule,
        MatSnackBarModule,
        MatBottomSheetModule,
        MatButtonModule,
    ]
})
export class EditKilometresComponent extends GenericEdit {
	showAdvancedSettings = signal(false);
	private calculateConsumption = inject(CalculateConsumptionService);

	constructor() {
		super();

		this.subtitle.set('Uredi kilometre');
		this.pageMode.set(PageMode.EDIT_KM);
	}

	override save(): void {
		if (this.consumptionForm!.valid) {
			this.savingInProgress.set(true);
			this.updateConsumption();
		} else {
			let errors = this.consumptionForm!.errors;
			this.snackbar.open(`Prisotne so napake: ${errors}`, 'OK');
		}
	}

	calculateKilometres(whichChanged: 'start' | 'end' | 'trip'): void {
		if (!this.consumption()!.firstFuel) {
			switch (whichChanged) {
				case 'start':
					this.consumptionForm!.controls.trip.setValue(
						this.consumptionForm!.value.end! - this.consumptionForm!.value.start!,
					);
					break;
				case 'end':
					this.consumptionForm!.controls.trip.setValue(
						this.consumptionForm!.value.end! - this.consumptionForm!.value.start!,
					);
					break;
				case 'trip':
					this.consumptionForm!.controls.end.setValue(
						this.consumptionForm!.value.start! + this.consumptionForm!.value.trip!,
					);
					break;
			}
			this.consumptionForm!.controls.consumption.setValue(
				this.calculateConsumption.calculate(this.consumptionForm!.value.trip!, this.consumption()!.sumLitres),
			);
		}
	}

	firstFuelToggled(): void {
		const value = this.consumptionForm.value.firstFuel;

		if (value) {
			this.consumptionForm.controls.start.removeValidators(Validators.required);
			this.consumptionForm.controls.consumption.setValue(null);
		} else {
			this.consumptionForm!.controls.consumption.setValue(
				this.calculateConsumption.calculate(this.consumptionForm!.value.trip!, this.consumption()!.sumLitres),
			);
			this.consumptionForm.controls.start.addValidators(Validators.required);
		}
	}

	protected override convertConsumptionToData(): void {
		this.convertTypes.convertConsumptionToFormGroup(this.consumption()!, this.consumptionForm!);
		setTimeout(() => this.loadingData.set(false), 300);
	}
}
