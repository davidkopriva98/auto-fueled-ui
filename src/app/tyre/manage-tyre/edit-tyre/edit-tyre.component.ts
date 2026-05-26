import { KeyValuePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, effect, inject, input, numberAttribute } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatOptionModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSnackBarModule } from '@angular/material/snack-bar';

import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { AfTitleComponent } from '../../../shared/components/af-title/af-title.component';
import { Tyre } from '../../entities/tyre';
import { TyreLocationFriendlyNamePipe } from '../../pipes/tyre-location-friendly-name.pipe';
import { TyreTypeFriendlyNamePipe } from '../../pipes/tyre-type-friendly-name.pipe';
import { TyreRestApiService } from '../../services/tyre-rest-api.service';
import { ManageTyreComponent } from '../manage-tyre.component';

@Component({
	selector: 'app-edit-tyre',
	templateUrl: '../manage-tyre.component.html',
	styleUrls: ['../manage-tyre.component.scss'],
	imports: [
		ReactiveFormsModule,
		MatFormFieldModule,
		MatInputModule,
		MatSelectModule,
		MatOptionModule,
		MatButtonModule,
		MatIconModule,
		KeyValuePipe,
		TyreTypeFriendlyNamePipe,
		MatSnackBarModule,
		MatBottomSheetModule,
		MatChipsModule,
		TyreLocationFriendlyNamePipe,
		MatSlideToggleModule,
		AfGridComponent,
		MatProgressSpinner,
		AfCardComponent,
		AfTitleComponent,
	],
})
export class EditTyreComponent extends ManageTyreComponent {
	tyreId = input.required({ transform: (v) => numberAttribute(v, -1) });

	private originalTyre?: Tyre;
	private tyreApi = inject(TyreRestApiService);

	constructor() {
		super();
		this.subtitle.set('Uredi pnevmatiko');
		this.loading.set(true);

		effect(() => {
			this.getTyre();
		});
	}

	override saveTyre() {
		if (this.tyreForm.valid) {
			const entity = this.createTyreEntity();
			entity.id = this.originalTyre!.id;
			entity.createdBy = this.originalTyre!.createdBy;
			this.tyreApi.updateTyre(this.vehicleId(), this.tyreId(), entity).subscribe({
				next: () => {
					this.snackbar.open('Pnevmatika uspešno posodobljena.', 'OK');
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

	private getTyre(): void {
		this.tyreApi.getTyre(this.vehicleId(), this.tyreId()).subscribe({
			next: (value) => {
				this.originalTyre = value;
				this.tyreForm.setValue({
					type: value.type,
					size: value.size ?? null,
					distanceDriven: value.distanceDriven,
					model: value.model,
					retired: value.retired,
					description: value.description ?? null,
					make: value.make,
					position: [value.position],
					onVehicle: value.onVehicle ?? false,
				});
				this.loading.set(false);
			},
			error: (err) => {
				this.location.back();
				this.snackbar.open('Napaka pri nalaganju pnevmatike.', 'OK');
				console.error('Error while loading tyre', err);
			},
		});
	}
}
