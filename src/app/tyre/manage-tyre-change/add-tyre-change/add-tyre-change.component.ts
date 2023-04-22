import { Component } from '@angular/core';
import { ManageTyreChangeComponent } from '../manage-tyre-change.component';
import { UserService } from '../../../services/user.service';
import { TyreRestApiService } from '../../services/tyre-rest-api.service';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TyreChangeRestApiService } from '../../services/tyre-change-rest-api.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
	selector: 'app-add-tyre-change',
	templateUrl: '../manage-tyre-change.component.html',
	styleUrls: ['../manage-tyre-change.component.scss'],
})
export class AddTyreChangeComponent extends ManageTyreChangeComponent {
	constructor(
		user: UserService,
		tyreApi: TyreRestApiService,
		route: ActivatedRoute,
		location: Location,
		snackbar: MatSnackBar,
		private tyreChangeApi: TyreChangeRestApiService
	) {
		super(user, tyreApi, route, location, snackbar);
	}

	override ngOnInit() {
		this.title = 'Dodaj menjavo pnevmatike';
		super.ngOnInit();
	}

	override tyreUpdated() {
		this.location.back();
	}

	override saveTyreChange() {
		if (this.tyreChangeForm.valid) {
			const entity = this.createTyreChangeEntity();
			this.tyreChangeApi.createTyreChange(this.vehicleId!, entity).subscribe({
				next: (response) => {
					this.updateTyreDistance(entity.fromTyre!.id!, entity.kilometres);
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
