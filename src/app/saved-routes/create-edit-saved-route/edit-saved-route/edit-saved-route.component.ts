import { ChangeDetectionStrategy, Component, effect, input, numberAttribute } from '@angular/core';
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
	selector: 'app-edit-saved-route',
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
export class EditSavedRouteComponent extends CreateEditSavedRouteComponent {
	protected savedRouteId = input.required({
		transform: (v) => numberAttribute(v, -1),
	});

	constructor() {
		super();
		this.loading.set(true);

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

		effect(() => {
			console.debug(`savedRouteId updated to ${this.savedRouteId()}`);
			this.getSavedRoute();
		});
	}

	override saveRoute() {
		if (this.savedRouteForm.valid) {
			super.createSavedRouteEntity();
			this.savedRouteApi.updateSaveRoute(this.savedRouteId(), this.newSavedRoute!).subscribe({
				next: () => {
					void this.location.back();
				},
				error: (err) => {
					this.snackBar.open('Napaka pri posodabljanju.', 'OK');
					console.error('Error while updating saved route', err);
				},
			});
		} else {
			this.snackBar.open('Nepopolni podatki.', 'OK');
		}
	}

	private getSavedRoute(): void {
		this.savedRouteApi.getSavedRoute(this.savedRouteId()).subscribe({
			next: (response) => {
				if (response.ok) {
					this.savedRouteForm.setValue({
						cityDriving: response.body!.cityDriving ?? 0,
						motorwayDriving: response.body!.motorwayDriving ?? 0,
						name: response.body!.name,
						ruralDriving: response.body!.ruralDriving ?? 0,
					});
					this.tripDistance.set(
						(response.body!.cityDriving ?? 0) +
							(response.body!.ruralDriving ?? 0) +
							(response.body!.motorwayDriving ?? 0),
					);
					setTimeout(() => this.loading.set(false), 300);
				} else {
					this.snackBar.open('Napaka med pridobivanjem poti');
					this.location.back();
				}
			},
			error: (err) => {
				console.error('Error while fetching saved route', err);
				this.snackBar.open('Napaka med pridobivanjem poti');
				this.location.back();
			},
		});
	}
}
