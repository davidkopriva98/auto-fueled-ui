import { Component } from '@angular/core';
import { ManageTyreComponent } from '../manage-tyre.component';
import { UserService } from '../../../services/user.service';
import { TyreRestApiService } from '../../services/tyre-rest-api.service';
import { ActivatedRoute } from '@angular/router';
import { KeyValuePipe, Location, NgFor, NgIf } from '@angular/common';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Tyre } from '../../entities/tyre';
import { HttpErrorResponse } from '@angular/common/http';
import { TyreTypeFriendlyNamePipe } from '../../pipes/tyre-type-friendly-name.pipe';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatOptionModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { LabelManageComponent } from '../../../components/label-manage/label-manage.component';
import { ReactiveFormsModule } from '@angular/forms';
import { NavBarComponent } from '../../../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatChipsModule } from '@angular/material/chips';
import { TyreLocationFriendlyNamePipe } from '../../pipes/tyre-location-friendly-name.pipe';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';

@Component({
	selector: 'app-edit-tyre',
	templateUrl: '../manage-tyre.component.html',
	styleUrls: ['../manage-tyre.component.scss'],
	standalone: true,
	imports: [
		NavBarComponent,
		ReactiveFormsModule,
		LabelManageComponent,
		MatFormFieldModule,
		MatInputModule,
		NgIf,
		MatSelectModule,
		NgFor,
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
	],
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
					retired: value.retired!,
					description: value.description ?? null,
					make: value.make!,
					location: value.location?.split(',') ?? null,
				});
				this.loading = false;
			},
			error: (err) => {
				this.location.back();
				this.snackbar.open('Napaka pri nalaganju pnevmatike.', 'OK');
				console.error('Error while loading tyre', err);
			},
		});
	}
}
