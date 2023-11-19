import { Component, Input, OnInit, signal, WritableSignal } from '@angular/core';
import { UserService } from '../../services/user.service';
import { ActivatedRoute } from '@angular/router';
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

@Component({
	selector: 'app-manage-tyre-change',
	templateUrl: './manage-tyre-change.component.html',
	styleUrls: ['./manage-tyre-change.component.scss'],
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
})
export class ManageTyreChangeComponent implements OnInit {
	@Input({ required: true }) vehicleId!: number;
	@Input() tyres!: TyreResponse;
	activeTyres: Tyre[] = [];
	activeTyresOnVehicle: Tyre[] = [];
	previousKilometres: WritableSignal<number | undefined> = signal(undefined);

	tyreChangeForm = new FormGroup<TyreChangeForm>({
		date: new FormControl<Date>(new Date(), { nonNullable: true, validators: [Validators.required] }),
		odo: new FormControl<number | null>(null, { nonNullable: true, validators: [Validators.required] }),
		description: new FormControl<string | null>(null),
		location: new FormControl<string | null>(null, [Validators.maxLength(255)]),
	});

	title: string = '';
	loading = false;

	showSelectTyres: WritableSignal<boolean> = signal(true);
	fromTyre: Tyre | undefined = undefined;
	toTyre: Tyre | undefined = undefined;
	tyreChangeDetails: WritableSignal<TyreChangeDetails[]> = signal([]);
	alreadyUsedTyres: WritableSignal<Set<number>> = signal(new Set<number>());

	constructor(
		public user: UserService,
		public route: ActivatedRoute,
		public location: Location,
		public snackbar: MatSnackBar,
		public tyreChangeApi: TyreChangeRestApiService
	) {}

	ngOnInit(): void {
		this.vehicleId = +this.vehicleId;
		if (!this.vehicleId) {
			this.snackbar.open('Napaka med pridobivanjem podatkov.', 'OK');
			this.location.back();
		}

		this.activeTyres = this.tyres.active;
		this.activeTyresOnVehicle = this.activeTyres.filter((tyre) => tyre.onVehicle);
		if (this.activeTyresOnVehicle.length === 0) {
			this.activeTyresOnVehicle = this.activeTyres;
		}

		this.tyreChangeApi.getTyreChanges(this.vehicleId).subscribe((response) => {
			if (response.length > 0) {
				this.previousKilometres.set(response.at(-1)!.odo);
				this.tyreChangeForm.controls.odo.addValidators(Validators.min(this.previousKilometres()!));
			}
		});
	}

	saveTyreChange(): void {}

	setFromTyre(tyre: Tyre): void {
		if (this.toTyre) {
			this.addTyreChangeDetail(tyre, this.toTyre!);
		} else {
			this.fromTyre = tyre;
		}
	}

	setToTyre(tyre: Tyre): void {
		if (this.fromTyre) {
			this.addTyreChangeDetail(this.fromTyre!, tyre);
		} else {
			this.toTyre = tyre;
		}
	}

	addTyreChangeDetail(from: Tyre, to: Tyre): void {
		const tyreSwap: TyreChangeDetails = {
			fromTyre: from,
			toTyre: to,
		};
		this.tyreChangeDetails.mutate((array) => array.push(tyreSwap));
		this.alreadyUsedTyres.mutate((array) => array.add(from.id!));
		this.alreadyUsedTyres.mutate((array) => array.add(to.id!));
		this.showSelectTyres.set(false);
		this.fromTyre = undefined;
		this.toTyre = undefined;
	}

	removeTyreDetail(tyreSwap: TyreChangeDetails): void {
		this.alreadyUsedTyres.mutate((ids) => ids.delete(tyreSwap.fromTyre.id!));
		this.alreadyUsedTyres.mutate((ids) => ids.delete(tyreSwap.toTyre.id!));
		this.tyreChangeDetails.update((data) =>
			data.filter((swap) => !(swap.toTyre.id === tyreSwap.toTyre.id && swap.fromTyre.id === tyreSwap.fromTyre.id))
		);
	}

	protected createTyreChangeEntity(): TyreChange {
		return {
			date: format(this.tyreChangeForm.value.date!, "yyyy-MM-dd'T'HH:mm:ss.SSSxxx"),
			description: this.tyreChangeForm.value.description ?? undefined,
			location: this.tyreChangeForm.value.location ?? undefined,
			tyreChangeDetails: this.tyreChangeDetails(),
			odo: this.tyreChangeForm.value.odo!,
			createdBy: this.user.email,
			modifiedBy: this.user.email,
		};
	}
}
