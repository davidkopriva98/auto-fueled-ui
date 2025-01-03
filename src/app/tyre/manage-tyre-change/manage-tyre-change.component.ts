import { ChangeDetectionStrategy, Component, effect, inject, input, signal, WritableSignal } from '@angular/core';
import { UserService } from '../../services/user.service';
import { Location, NgFor, NgIf, NgOptimizedImage } from '@angular/common';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TyreChangeForm } from '../entities/tyre-change-form';
import { Tyre } from '../entities/tyre';
import { TyreChange } from '../entities/tyre-change';
import { format } from 'date-fns';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatOptionModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { InputDateComponent } from '../../components/input-date/input-date.component';
import { LabelManageComponent } from '../../components/label-manage/label-manage.component';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { TyreChangeDetails } from '../entities/tyre-change-details';
import { MatCardModule } from '@angular/material/card';
import { TyreChangeRestApiService } from '../services/tyre-change-rest-api.service';
import { TyreResponse } from '../entities/tyre-response';
import { TyreLocationFriendlyNamePipe } from '../pipes/tyre-location-friendly-name.pipe';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ITEMS_ANIMATION, LIST_ANIMATION } from '../../animations/list-items.animation';
import { BaseComponent } from '../../helpers/base-component';
import { NavBarPropertiesService } from '../../services/nav-bar-properties.service';
import { PageMode } from '../../helpers/page-mode.enum';

@Component({
    selector: 'app-manage-tyre-change',
    templateUrl: './manage-tyre-change.component.html',
    styleUrls: ['./manage-tyre-change.component.scss'],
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
    animations: [LIST_ANIMATION(), ITEMS_ANIMATION],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ManageTyreChangeComponent extends BaseComponent {
	vehicleId = input.required({
		transform: (value: undefined | string) => (typeof value === 'string' ? Number.parseInt(value) : undefined),
	});
	tyres = input.required<TyreResponse>();
	activeTyres: Tyre[] = [];
	activeTyresOnVehicle: Tyre[] = [];
	activeTyresNotOnVehicle: Tyre[] = [];
	previousKilometres: WritableSignal<number | undefined> = signal(undefined);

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

	protected subtitle = signal<string | undefined>(undefined);
	protected loading = signal(false);
	protected tyreChangeDetails: WritableSignal<TyreChangeDetails[]> = signal([]);
	protected alreadyUsedTyres: WritableSignal<Set<number>> = signal(new Set<number>());
	protected isEditMode = signal(false);
	protected snackbar = inject(MatSnackBar);
	protected tyreChangeApi = inject(TyreChangeRestApiService);
	protected location = inject(Location);
	protected user = inject(UserService);
	private tyreLocationFriendlyNamePipe = inject(TyreLocationFriendlyNamePipe);
	private navBarProperties = inject(NavBarPropertiesService);

	constructor() {
		super();

		effect(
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
		);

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

	saveTyreChange(): void {}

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
			createdBy: this.user.email,
			modifiedBy: this.user.email,
		};
	}
}
