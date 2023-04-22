import { Component } from '@angular/core';
import { ManageTyreComponent } from '../manage-tyre.component';
import { UserService } from '../../../services/user.service';
import { TyreRestApiService } from '../../services/tyre-rest-api.service';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Tyre } from '../../entities/tyre';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
	selector: 'app-edit-tyre',
	templateUrl: '../manage-tyre.component.html',
	styleUrls: ['../manage-tyre.component.scss'],
})
export class EditTyreComponent extends ManageTyreComponent {
	private tyreId?: number;
	private originalTyre?: Tyre;

	constructor(
		user: UserService,
		private tyreApi: TyreRestApiService,
		route: ActivatedRoute,
		location: Location,
		snackbar: MatSnackBar
	) {
		super(user, route, location, snackbar);
	}

	override ngOnInit() {
		this.loading = true;
		super.ngOnInit();

		if (this.route.snapshot.paramMap.has('tyreId')) {
			this.tyreId = +this.route.snapshot.paramMap.get('tyreId')!;
			this.getTyre();
		} else {
			this.snackbar.open('Napaka med pridobivanjem podatkov.', 'OK');
			this.location.back();
		}
	}

	override saveTyre() {
		if (this.tyreForm.valid) {
			const entity = this.createTyreEntity();
			entity.id = this.originalTyre!.id;
			entity.createdBy = this.originalTyre!.createdBy;
			this.tyreApi.updateTyre(this.vehicleId!, this.tyreId!, entity).subscribe({
				next: (response) => {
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
		this.tyreApi.getTyre(this.vehicleId!, this.tyreId!).subscribe({
			next: (value) => {
				this.originalTyre = value;
				this.tyreForm.setValue({
					type: value.type!,
					size: value.size ?? null,
					distanceDriven: value.distanceDriven!,
					model: value.model!,
					description: value.description ?? null,
					make: value.make!,
				});
				this.loading = false;
			},
			error: (err) => {
				this.location.back();
				this.snackbar.open('Napaka pri nalaganju pnevmatike.', 'OK');
				console.error('Error while loading consumption', err);
			},
		});
	}
}
