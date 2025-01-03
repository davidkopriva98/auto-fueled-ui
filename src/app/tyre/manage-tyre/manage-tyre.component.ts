import { Component, effect, inject, input, numberAttribute, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TyreForm } from '../entities/tyre-form';
import { TyreType } from '../helpers/tyre-type';
import { Tyre } from '../entities/tyre';
import { UserService } from '../../services/user.service';
import { KeyValuePipe, Location, NgFor, NgIf } from '@angular/common';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { TyreTypeFriendlyNamePipe } from '../pipes/tyre-type-friendly-name.pipe';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatOptionModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { LabelManageComponent } from '../../components/label-manage/label-manage.component';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatChipsModule } from '@angular/material/chips';
import { TyreLocationEnum } from '../helpers/tyre-location-enum';
import { TyreLocationFriendlyNamePipe } from '../pipes/tyre-location-friendly-name.pipe';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { BaseComponent } from '../../helpers/base-component';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PageMode } from '../../helpers/page-mode.enum';
import { NavBarPropertiesService } from '../../services/nav-bar-properties.service';

@Component({
    selector: 'app-manage-tyre',
    templateUrl: './manage-tyre.component.html',
    styleUrls: ['./manage-tyre.component.scss'],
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
    ]
})
export class ManageTyreComponent extends BaseComponent {
	vehicleId = input.required({ transform: (v: string) => numberAttribute(v, -1) });

	tyreForm = new FormGroup<TyreForm>({
		make: new FormControl(null, { nonNullable: true, validators: [Validators.required] }),
		model: new FormControl(null, { nonNullable: true, validators: [Validators.required] }),
		size: new FormControl(null, { nonNullable: true, validators: [Validators.required] }),
		type: new FormControl(null, { nonNullable: true, validators: [Validators.required] }),
		retired: new FormControl<boolean>(false, { nonNullable: true, validators: [Validators.required] }),
		position: new FormControl([], { nonNullable: true, validators: [Validators.required] }),
		onVehicle: new FormControl(false, { nonNullable: true, validators: [Validators.required] }),
		distanceDriven: new FormControl(0, { nonNullable: true, validators: [Validators.required] }),
		description: new FormControl(null),
	});
	loading = signal(false);
	allowMultipleLocations = false;
	subtitle = signal<undefined | string>(undefined);
	public location = inject(Location);
	public snackbar = inject(MatSnackBar);
	protected readonly TyreType = TyreType;
	protected readonly TyreLocation = TyreLocationEnum;
	private user = inject(UserService);
	private navBarProperties = inject(NavBarPropertiesService);

	constructor() {
		super();

		this.navBarProperties.onSaveButtonClick.pipe(takeUntilDestroyed()).subscribe(() => this.saveTyre());

		effect(
			() => {
				this.navBarProperties.disableSaveButton.set(this.loading());
			},
			{ allowSignalWrites: true },
		);

		effect(
			() => {
				if (this.subtitle() && this.vehicleId()) {
					this.pageProperties.set({
						title: this.subtitle()!,
						forceHide: true,
						mode: 'vehicle-details',
						vehicleId: this.vehicleId()!,
						pageMode: PageMode.CREATE_EDIT_TYRE,
					});
				}
			},
			{ allowSignalWrites: true },
		);
	}

	saveTyre(): void {}

	protected createTyreEntity(): Tyre {
		return {
			make: this.tyreForm.value.make!,
			type: this.tyreForm.value.type!,
			size: this.tyreForm.value.size!,
			retired: this.tyreForm.value.retired!,
			description: this.tyreForm.value.description?.trim() ?? undefined,
			model: this.tyreForm.value.model!,
			position: this.tyreForm.value.position!.join(','),
			onVehicle: this.tyreForm.value.onVehicle!,
			distanceDriven: this.tyreForm.controls.distanceDriven.value!,
			createdBy: this.user.email!,
			modifiedBy: this.user.email!,
		};
	}
}
