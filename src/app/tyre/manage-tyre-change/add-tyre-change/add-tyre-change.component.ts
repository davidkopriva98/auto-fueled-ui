import { Component } from '@angular/core';
import { ManageTyreChangeComponent } from '../manage-tyre-change.component';
import { UserService } from '../../../services/user.service';
import { ActivatedRoute } from '@angular/router';
import { Location, NgFor, NgIf, NgOptimizedImage } from '@angular/common';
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
import { MatCardModule } from '@angular/material/card';
import { TyreLocationFriendlyNamePipe } from '../../pipes/tyre-location-friendly-name.pipe';

@Component({
	selector: 'app-add-tyre-change',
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
		MatCardModule,
		NgOptimizedImage,
		TyreLocationFriendlyNamePipe,
	],
	providers: [TyreLocationFriendlyNamePipe],
})
export class AddTyreChangeComponent extends ManageTyreChangeComponent {
	constructor(
		user: UserService,
		route: ActivatedRoute,
		location: Location,
		snackbar: MatSnackBar,
		tyreChangeApi: TyreChangeRestApiService
	) {
		super(user, route, location, snackbar, tyreChangeApi);
	}

	override ngOnInit() {
		this.title = 'Dodaj menjavo pnevmatike';
		super.ngOnInit();
	}

	override saveTyreChange() {
		if (this.tyreChangeForm.valid) {
			const entity = this.createTyreChangeEntity();
			this.tyreChangeApi.createTyreChange(this.vehicleId!, entity).subscribe({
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
