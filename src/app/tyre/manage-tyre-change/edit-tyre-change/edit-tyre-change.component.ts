import { Component } from '@angular/core';
import { ManageTyreChangeComponent } from '../manage-tyre-change.component';
import { TyreChange } from '../../entities/tyre-change';
import { UserService } from '../../../services/user.service';
import { TyreRestApiService } from '../../services/tyre-rest-api.service';
import { ActivatedRoute } from '@angular/router';
import { Location, NgFor, NgIf } from '@angular/common';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { TyreChangeRestApiService } from '../../services/tyre-change-rest-api.service';
import { HttpErrorResponse } from '@angular/common/http';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatOptionModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { InputDateComponent } from '../../../components/input-date/input-date.component';
import { LabelManageComponent } from '../../../components/label-manage/label-manage.component';
import { ReactiveFormsModule } from '@angular/forms';
import { NavBarComponent } from '../../../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';

@Component({
	selector: 'app-edit-tyre-change',
	templateUrl: '../manage-tyre-change.component.html',
	styleUrls: ['../manage-tyre-change.component.scss'],
	standalone: true,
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
	],
})
export class EditTyreChangeComponent extends ManageTyreChangeComponent {
	private tyreChangeId?: number;
	private originalTyreChange?: TyreChange;
	private numOfTyreUpdates = 0;
	private newTyreChange?: TyreChange;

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
		this.title = 'Uredi menjavo pnevmatike';
		this.loading = true;
		super.ngOnInit();

		if (this.route.snapshot.paramMap.has('tyreChangeId')) {
			this.tyreChangeId = +this.route.snapshot.paramMap.get('tyreChangeId')!;
			this.getTyreChange();
		} else {
			this.snackbar.open('Napaka med pridobivanjem podatkov.', 'OK');
			this.location.back();
		}
	}

	override tyreUpdated() {
		if (this.numOfTyreUpdates > 0) {
			this.location.back();
		} else {
			this.numOfTyreUpdates++;
			this.updateTyreDistance(this.newTyreChange!.fromTyre!.id!, this.newTyreChange!.kilometres);
		}
	}

	override saveTyreChange() {
		if (this.tyreChangeForm.valid) {
			this.newTyreChange = this.createTyreChangeEntity();
			this.newTyreChange.id = this.tyreChangeId!;
			this.tyreChangeApi.updateTyreChange(this.vehicleId!, this.tyreChangeId!, this.newTyreChange).subscribe({
				next: (response) => {
					this.updateTyreDistance(this.originalTyreChange!.fromTyre!.id!, this.originalTyreChange!.kilometres * -1);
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
		this.tyreChangeApi.getTyreChange(this.vehicleId!, this.tyreChangeId!).subscribe({
			next: (value) => {
				this.originalTyreChange = value;
				this.tyreChangeForm.setValue({
					date: new Date(value.date),
					description: value.description ?? null,
					fromTyre: this.tyres.find((tyre) => tyre.id === value.fromTyre.id)!,
					toTyre: this.tyres.find((tyre) => tyre.id === value.toTyre.id)!,
					kilometres: value.kilometres,
				});
				this.loading = false;
			},
			error: (err) => {
				this.location.back();
				this.snackbar.open('Napaka pri nalaganju menjave pnevmatike.', 'OK');
				console.error('Error while loading tyre change', err);
			},
		});
	}
}
