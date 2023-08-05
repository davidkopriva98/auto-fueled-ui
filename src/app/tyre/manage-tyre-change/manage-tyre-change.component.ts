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
import { TyreSwap } from '../entities/tyre-swap';
import { MatCardModule } from '@angular/material/card';
import { TyreChangeRestApiService } from '../services/tyre-change-rest-api.service';
import { TyreResponse } from '../entities/tyre-response';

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
	],
})
export class ManageTyreChangeComponent implements OnInit {
	@Input({ required: true }) vehicleId!: number;
	@Input() tyres!: TyreResponse;
	activeTyres: Tyre[] = [];
	previousKilometres: WritableSignal<number | undefined> = signal(undefined);

	tyreChangeForm = new FormGroup<TyreChangeForm>({
		date: new FormControl<Date>(new Date(), { nonNullable: true, validators: [Validators.required] }),
		kilometres: new FormControl<number | null>(null, { nonNullable: true, validators: [Validators.required] }),
		description: new FormControl<string | null>(null),
	});

	title: string = '';
	loading = false;

	fromTyre: WritableSignal<Tyre | undefined> = signal(undefined);
	toTyre: WritableSignal<Tyre | undefined> = signal(undefined);
	tyreSwaps: WritableSignal<TyreSwap[]> = signal([]);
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

		this.tyreChangeApi.getTyreChanges(this.vehicleId).subscribe((response) => {
			if (response.length > 0) {
				this.previousKilometres.set(response[0].kilometres);
			}
		});
	}

	saveTyreChange(): void {}

	addTyreSwap(): void {
		const tyreSwap: TyreSwap = {
			fromTyre: this.fromTyre()!,
			toTyre: this.toTyre()!,
		};
		this.tyreSwaps.mutate((array) => array.push(tyreSwap));
		this.alreadyUsedTyres.mutate((array) => array.add(this.fromTyre()!.id!));
		this.alreadyUsedTyres.mutate((array) => array.add(this.toTyre()!.id!));
		this.fromTyre.set(undefined);
		this.toTyre.set(undefined);
	}

	removeTyreSwap(tyreSwap: TyreSwap): void {
		this.alreadyUsedTyres.mutate((ids) => ids.delete(tyreSwap.fromTyre.id!));
		this.alreadyUsedTyres.mutate((ids) => ids.delete(tyreSwap.toTyre.id!));
		this.tyreSwaps.update((data) =>
			data.filter((swap) => !(swap.toTyre.id === tyreSwap.toTyre.id && swap.fromTyre.id === tyreSwap.fromTyre.id))
		);
	}

	protected createTyreChangeEntity(): TyreChange {
		return {
			date: format(this.tyreChangeForm.value.date!, "yyyy-MM-dd'T'HH:mm:ss.SSSxxx"),
			description: this.tyreChangeForm.value.description ?? undefined,
			tyreSwaps: this.tyreSwaps(),
			kilometres: this.tyreChangeForm.value.kilometres!,
			createdBy: this.user.email,
			modifiedBy: this.user.email,
		};
	}
}
