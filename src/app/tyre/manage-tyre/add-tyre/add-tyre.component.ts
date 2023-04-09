import { Component } from '@angular/core';
import { ManageTyreComponent } from '../manage-tyre.component';
import { TyreRestApiService } from '../../services/tyre-rest-api.service';
import { UserService } from '../../../services/user.service';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
	selector: 'app-add-tyre',
	templateUrl: '../manage-tyre.component.html',
	styleUrls: ['../manage-tyre.component.scss'],
})
export class AddTyreComponent extends ManageTyreComponent {
	constructor(
		user: UserService,
		private tyreApi: TyreRestApiService,
		route: ActivatedRoute,
		location: Location,
		snackbar: MatSnackBar
	) {
		super(user, route, location, snackbar);
	}

	override saveTyre() {
		if (this.tyreForm.valid) {
			const entity = this.createTyreEntity();
			this.tyreApi.createTyre(this.vehicleId!, entity).subscribe({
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
}
