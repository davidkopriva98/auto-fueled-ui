import { ChangeDetectionStrategy, Component, inject, model, signal } from '@angular/core';
import { BaseComponent } from '../../helpers/base-component';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { SavedRouteForm } from '../entities/saved-route-form';
import { NavBarPropertiesService } from '../../services/nav-bar-properties.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { SavedRoute } from '../entities/saved-route';
import { MatError, MatFormField, MatHint, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { InputDrivingLocationComponent } from '../../fuel/components/input-driving-location/input-driving-location.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SavedRoutesApiService } from '../services/saved-routes-api.service';
import { Location } from '@angular/common';
import { MtxLoader } from '@ng-matero/extensions/loader';

@Component({
	selector: 'app-create-edit-saved-route',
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
	templateUrl: './create-edit-saved-route.component.html',
	styleUrl: './create-edit-saved-route.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CreateEditSavedRouteComponent extends BaseComponent {
	tripDistance = model<number | undefined>(undefined);
	savedRouteForm = new FormGroup<SavedRouteForm>({
		cityDriving: new FormControl<number | null>(null),
		motorwayDriving: new FormControl<number | null>(null),
		ruralDriving: new FormControl<number | null>(null),
		name: new FormControl<string>('', {
			nonNullable: true,
			validators: [Validators.required, Validators.maxLength(255)],
		}),
	});
	loading = signal(false);
	protected newSavedRoute?: SavedRoute;
	protected location = inject(Location);
	protected savedRouteApi = inject(SavedRoutesApiService);
	protected snackBar = inject(MatSnackBar);
	private navBarProperties = inject(NavBarPropertiesService);

	constructor() {
		super();

		this.navBarProperties.onSaveButtonClick.pipe(takeUntilDestroyed()).subscribe(() => this.saveRoute());
	}

	saveRoute(): void {}

	protected createSavedRouteEntity(): void {
		this.newSavedRoute = {
			cityDriving: this.savedRouteForm.value.cityDriving ?? undefined,
			motorwayDriving: this.savedRouteForm.value.motorwayDriving ?? undefined,
			name: this.savedRouteForm.value.name!,
			ruralDriving: this.savedRouteForm.value.ruralDriving ?? undefined,
		};
	}
}
