import { ChangeDetectionStrategy, Component, effect, input, OnInit } from '@angular/core';
import { ManageTyreChangeComponent } from '../manage-tyre-change.component';
import { NgFor, NgIf, NgOptimizedImage } from '@angular/common';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatOptionModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { InputDateComponent } from '../../../components/input-date/input-date.component';
import { LabelManageComponent } from '../../../components/label-manage/label-manage.component';
import { ReactiveFormsModule, Validators } from '@angular/forms';
import { NavBarComponent } from '../../../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatCardModule } from '@angular/material/card';
import { TyreLocationFriendlyNamePipe } from '../../pipes/tyre-location-friendly-name.pipe';

@Component({
    selector: 'app-edit-tyre-change',
    templateUrl: '../manage-tyre-change.component.html',
    styleUrls: ['../manage-tyre-change.component.scss'],
    imports: [
        NavBarComponent,
        ReactiveFormsModule,
        LabelManageComponent,
        InputDateComponent,
        MatFormFieldModule,
        MatInputModule,
        NgIf,
        MatSelectModule,
        NgFor,
        MatOptionModule,
        MatButtonModule,
        MatIconModule,
        MatSnackBarModule,
        MatBottomSheetModule,
        MatCardModule,
        NgOptimizedImage,
        TyreLocationFriendlyNamePipe,
    ],
    providers: [TyreLocationFriendlyNamePipe],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class EditTyreChangeComponent extends ManageTyreChangeComponent implements OnInit {
	tyreChangeId = input.required({
		transform: (value: undefined | string) => (typeof value === 'string' ? Number.parseInt(value) : undefined),
	});

	constructor() {
		super();
		this.subtitle.set('Uredi menjavo pnevmatike');
		this.loading.set(true);
		this.isEditMode.set(true);

		effect(() => {
			if (this.tyreChangeId() !== undefined) {
				this.getTyreChange();
			} else {
				this.snackbar.open('Napaka med pridobivanjem podatkov.', 'OK');
				this.location.back();
			}
		});
	}

	ngOnInit() {
		this.tyreChangeApi.getTyreChanges(this.vehicleId()!).subscribe((response) => {
			if (response.length > 0) {
				const currentIndex = response.findIndex((value) => value.id === this.tyreChangeId());

				if (currentIndex + 1 < response.length) {
					this.previousKilometres.set(response.at(currentIndex + 1)!.odo);
					this.tyreChangeForm.controls.odo.addValidators(Validators.min(this.previousKilometres()!));
				}
			}
		});
	}

	override saveTyreChange() {
		if (this.tyreChangeForm.valid) {
			const updatedTyreChange = this.createTyreChangeEntity();

			this.tyreChangeApi.updateTyreChange(this.vehicleId()!, this.tyreChangeId()!, updatedTyreChange).subscribe({
				next: () => {
					this.snackbar.open(`Uspešno posodobljeno!`, 'OK');
					this.location.back();
				},
				error: (err: HttpErrorResponse) => {
					this.snackbar.open(`Napaka pri shranjevanju (${err.status})`, 'OK');
					console.warn(err);
				},
			});
		} else {
			this.snackbar.open('Manjkajo nekateri podatki.', 'OK');
		}
	}

	private getTyreChange(): void {
		this.tyreChangeApi.getTyreChange(this.vehicleId()!, this.tyreChangeId()!).subscribe({
			next: (value) => {
				this.tyreChangeForm.patchValue({
					date: new Date(value.date),
					description: value.description ?? null,
					odo: value.odo,
					location: value.location ?? null,
				});
				this.tyreChangeDetails.set(value.tyreChangeDetails ?? []);
				this.loading.set(false);
			},
			error: (err) => {
				this.location.back();
				this.snackbar.open('Napaka pri nalaganju menjave pnevmatike.', 'OK');
				console.error('Error while loading tyre change', err);
			},
		});
	}
}
