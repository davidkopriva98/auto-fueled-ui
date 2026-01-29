import { Location, NgOptimizedImage } from '@angular/common';
import {
	ChangeDetectionStrategy,
	Component,
	computed,
	effect,
	inject,
	input,
	numberAttribute,
	signal,
	untracked,
	WritableSignal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatOptionModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { format } from 'date-fns';

import { InputDateComponent } from '../../components/input-date/input-date.component';
import { BaseComponent } from '../../helpers/base-component';
import { UserService } from '../../services/user.service';
import { AfCardComponent } from '../../shared/components/af-card/af-card.component';
import { AfGridComponent } from '../../shared/components/af-grid/af-grid.component';
import { AfTitleComponent } from '../../shared/components/af-title/af-title.component';
import { AfNavbarService } from '../../shared/services/af-navbar.service';
import { Gap } from '../../shared/types/gap.type';
import { Tyre } from '../entities/tyre';
import { TyreChange } from '../entities/tyre-change';
import { TyreChangeDetails } from '../entities/tyre-change-details';
import { TyreChangeForm } from '../entities/tyre-change-form';
import { TyreResponse } from '../entities/tyre-response';
import { TyreLocationFriendlyNamePipe } from '../pipes/tyre-location-friendly-name.pipe';
import { TyreChangeRestApiService } from '../services/tyre-change-rest-api.service';

@Component({
	selector: 'app-manage-tyre-change',
	templateUrl: './manage-tyre-change.component.html',
	styleUrls: ['./manage-tyre-change.component.scss'],
	imports: [
		ReactiveFormsModule,
		InputDateComponent,
		MatFormFieldModule,
		MatInputModule,
		MatSelectModule,
		MatOptionModule,
		MatButtonModule,
		MatIconModule,
		MatSnackBarModule,
		MatBottomSheetModule,
		MatCardModule,
		NgOptimizedImage,
		TyreLocationFriendlyNamePipe,
		AfGridComponent,
		MatProgressSpinner,
		AfCardComponent,
		AfTitleComponent,
	],
	providers: [TyreLocationFriendlyNamePipe],
	animations: [],
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'selected-vehicle-page', '[class.selected-vehicle-page--flex]': 'loading()' },
})
export class ManageTyreChangeComponent extends BaseComponent {
	readonly vehicleId = input.required({ transform: numberAttribute });
	readonly tyres = input.required<TyreResponse>();
	activeTyres: Tyre[] = [];
	activeTyresOnVehicle: Tyre[] = [];
	activeTyresNotOnVehicle: Tyre[] = [];
	readonly previousKilometres = signal<number | undefined>(undefined);

	tyreChangeForm = new FormGroup<TyreChangeForm>({
		date: new FormControl<Date>(new Date(), { nonNullable: true, validators: [Validators.required] }),
		odo: new FormControl<number | null>(null, { nonNullable: true, validators: [Validators.required] }),
		description: new FormControl<string | null>(null),
		location: new FormControl<string | null>(null, [Validators.maxLength(255)]),
		fromTo: new FormGroup({
			fromTyre: new FormControl<Tyre | undefined>(undefined, { nonNullable: true }),
			toTyre: new FormControl<Tyre | undefined>(undefined, { nonNullable: true }),
		}),
	});
	readonly innerCardPadding = computed<Gap>(() => (this.deviceSize.isHandset() ? 'small' : 'medium'));

	protected subtitle = signal<string | undefined>(undefined);
	protected loading = signal(false);
	protected tyreChangeDetails: WritableSignal<TyreChangeDetails[]> = signal([]);
	protected alreadyUsedTyres: WritableSignal<Set<number>> = signal(new Set<number>());
	protected isEditMode = signal(false);
	protected snackbar = inject(MatSnackBar);
	protected tyreChangeApi = inject(TyreChangeRestApiService);
	protected location = inject(Location);
	protected userService = inject(UserService);
	private tyreLocationFriendlyNamePipe = inject(TyreLocationFriendlyNamePipe);
	private afNavbar = inject(AfNavbarService);

	constructor() {
		super();
		this.afNavbar.saveButtonClicked.pipe(takeUntilDestroyed()).subscribe(() => this.saveTyreChange());

		effect(() => {
			untracked(() => this.afNavbar.disableSaveButton).set(this.loading());
		});

		/*effect(
			() => {
				this.navBarProperties.disableSaveButton.set(this.loading());
			},
			{ allowSignalWrites: true },
		);

		this.navBarProperties.onSaveButtonClick.pipe(takeUntilDestroyed()).subscribe(() => this.saveTyreChange());

		effect(
			() => {
				if (this.subtitle() && this.vehicleId()) {
					this.pageProperties.set({
						title: this.subtitle()!,
						forceHide: true,
						mode: 'vehicle-details',
						vehicleId: this.vehicleId()!,
						pageMode: PageMode.CREATE_EDIT_TYRE_CHANGE,
					});
				}
			},
			{ allowSignalWrites: true },
		);*/

		effect(() => {
			if (this.vehicleId() == undefined) {
				console.warn('No vehicleId set.');
				this.snackbar.open('Napaka med pridobivanjem podatkov.', 'OK');
				this.location.back();
			}
		});

		effect(() => {
			this.activeTyres = this.tyres().active;
			this.activeTyresOnVehicle = this.activeTyres.filter((tyre) => tyre.onVehicle);
			if (this.activeTyresOnVehicle.length === 0) {
				this.activeTyresOnVehicle = this.activeTyres;
			}

			this.activeTyresNotOnVehicle = this.activeTyres.filter((tyre) => !tyre.onVehicle);
		});

		this.tyreChangeForm.controls.fromTo.valueChanges.pipe(takeUntilDestroyed()).subscribe((newValues) => {
			if (newValues.fromTyre != undefined && newValues.toTyre != undefined) {
				this.addTyreChangeDetail(newValues.fromTyre, newValues.toTyre);
			}
		});
	}

	saveTyreChange(): void {
		// Needs to be overridden
	}

	addTyreChangeDetail(from: Tyre, to: Tyre): void {
		const tyreSwap: TyreChangeDetails = {
			fromTyre: from,
			toTyre: to,
		};
		this.tyreChangeDetails.update((array) => {
			array.push(tyreSwap);
			return array;
		});
		this.alreadyUsedTyres.update((array) => array.add(from.id!));
		this.alreadyUsedTyres.update((array) => array.add(to.id!));

		this.tyreChangeForm.controls.fromTo.reset();
	}

	magicChangeTyres(): void {
		if (
			this.activeTyresOnVehicle.length === this.activeTyresNotOnVehicle.length &&
			this.activeTyresOnVehicle.length > 0
		) {
			if (this.alreadyUsedTyres().size === 0) {
				this.activeTyresOnVehicle.forEach((oldTyre) => {
					const newTyre = this.activeTyresNotOnVehicle.filter((tyre) => tyre.position == oldTyre.position);

					if (newTyre.length === 1) {
						this.addTyreChangeDetail(oldTyre, newTyre[0]);
					} else {
						this.snackbar.open(
							'Najdenih več kot 1 pnevmatika s pozicijo ' +
								this.tyreLocationFriendlyNamePipe.transform(oldTyre.position),
							'OK',
						);
					}
				});
			} else {
				this.snackbar.open('Odstranite že dodane zamenjave pnevmatik.', 'OK');
			}
		} else {
			this.snackbar.open('Najdenih ni bilo nobenih prevmatik.', 'OK');
		}
	}

	removeTyreDetail(tyreSwap: TyreChangeDetails): void {
		this.alreadyUsedTyres.update((ids) => {
			ids.delete(tyreSwap.fromTyre.id!);
			return ids;
		});
		this.alreadyUsedTyres.update((ids) => {
			ids.delete(tyreSwap.toTyre.id!);
			return ids;
		});
		this.tyreChangeDetails.update((data) =>
			data.filter((swap) => !(swap.toTyre.id === tyreSwap.toTyre.id && swap.fromTyre.id === tyreSwap.fromTyre.id)),
		);
	}

	protected createTyreChangeEntity(): TyreChange {
		return {
			date: format(this.tyreChangeForm.value.date!, "yyyy-MM-dd'T'HH:mm:ss.SSSxxx"),
			description: this.tyreChangeForm.value.description ?? undefined,
			location: this.tyreChangeForm.value.location ?? undefined,
			tyreChangeDetails: this.tyreChangeDetails(),
			trip: this.tyreChangeForm.value.odo! - (this.previousKilometres() ?? 0),
			odo: this.tyreChangeForm.value.odo!,
			createdBy: this.userService.user!.email,
			modifiedBy: this.userService.user!.email,
		};
	}
}
