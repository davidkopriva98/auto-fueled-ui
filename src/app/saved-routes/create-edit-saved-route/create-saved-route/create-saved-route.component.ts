import { ChangeDetectionStrategy, Component, effect } from '@angular/core';
import { CreateEditSavedRouteComponent } from '../create-edit-saved-route.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatError, MatFormField, MatHint, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { InputDrivingLocationComponent } from '../../../fuel/components/input-driving-location/input-driving-location.component';
import { PageMode } from '../../../helpers/page-mode.enum';
import { MtxLoader } from '@ng-matero/extensions/loader';

@Component({
	selector: 'app-create-saved-route',
	standalone: true,
	imports: [
		ReactiveFormsModule,
		MatFormField,
		MatInput,
		MatHint,
		MatFabButton,
		MatIcon,
		InputDrivingLocationComponent,
		FormsModule,
		MatSuffix,
		MatLabel,
		MatError,
		MtxLoader,
	],
	templateUrl: '../create-edit-saved-route.component.html',
	styleUrl: '../create-edit-saved-route.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CreateSavedRouteComponent extends CreateEditSavedRouteComponent {
	constructor() {
		super();

		effect(
			() => {
				this.pageProperties.set({
					title: this.title(),
					forceHide: true,
					mode: 'all-vehicles',
					vehicleId: -1,
					pageMode: PageMode.CREATE_EDIT_SAVED_ROUTE,
				});
			},
			{ allowSignalWrites: true },
		);
	}

	override saveRoute() {
		if (this.savedRouteForm.valid) {
			super.createSavedRouteEntity();
			this.savedRouteApi.createSaveRoute(this.newSavedRoute!).subscribe({
				next: () => {
					void this.location.back();
				},
				error: (err) => {
					this.snackBar.open('Napaka pri shranjevanju.', 'OK');
					console.error('Error while saving saved route', err);
				},
			});
		} else {
			this.snackBar.open('Nepopolni podatki.', 'OK');
		}
	}
}
