import { Component, computed, effect, inject, input, numberAttribute, signal, untracked } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TyreForm } from '../entities/tyre-form';
import { TyreType } from '../helpers/tyre-type';
import { Tyre } from '../entities/tyre';
import { UserService } from '../../services/user.service';
import { KeyValuePipe, Location } from '@angular/common';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { TyreTypeFriendlyNamePipe } from '../pipes/tyre-type-friendly-name.pipe';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatOptionModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatChipsModule } from '@angular/material/chips';
import { TyreLocationEnum } from '../helpers/tyre-location-enum';
import { TyreLocationFriendlyNamePipe } from '../pipes/tyre-location-friendly-name.pipe';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { BaseComponent } from '../../helpers/base-component';
import { collapse, expand, fadeInExpand, fadeOutCollapse } from '../../animations/animations';
import { ITEMS_ANIMATION } from '../../animations/list-items.animation';
import { costListAnimation } from '../../cost/animations/cost-list.animation';
import { AfGridComponent } from '../../shared/components/af-grid/af-grid.component';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { AfCardComponent } from '../../shared/components/af-card/af-card.component';
import { Gap } from '../../shared/types/gap.type';
import { AfTitleComponent } from '../../shared/components/af-title/af-title.component';
import { AfNavbarService } from '../../shared/services/af-navbar.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
	selector: 'app-manage-tyre',
	templateUrl: './manage-tyre.component.html',
	styleUrls: ['./manage-tyre.component.scss'],
	imports: [
		ReactiveFormsModule,
		MatFormFieldModule,
		MatInputModule,
		MatSelectModule,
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
		AfGridComponent,
		MatProgressSpinner,
		AfCardComponent,
		AfTitleComponent,
	],
	host: { class: 'selected-vehicle-page', '[class.selected-vehicle-page--flex]': 'loading()' },
	animations: [fadeInExpand(300), fadeOutCollapse(300), ITEMS_ANIMATION, costListAnimation(), expand, collapse],
})
export class ManageTyreComponent extends BaseComponent {
	readonly innerCardPadding = computed<Gap>(() => (this.deviceSize.isHandset() ? 'small' : 'medium'));
	readonly vehicleId = input.required({ transform: numberAttribute });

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
	private afNavbar = inject(AfNavbarService);

	constructor() {
		super();

		this.afNavbar.saveButtonClicked.pipe(takeUntilDestroyed()).subscribe(() => this.saveTyre());

		effect(() => {
			untracked(() => this.afNavbar.disableSaveButton).set(this.loading());
		});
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
