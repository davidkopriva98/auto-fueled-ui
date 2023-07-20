import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { ActivatedRoute } from '@angular/router';
import { Location, NgFor, NgIf } from '@angular/common';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TyreChangeForm } from '../entities/tyre-change-form';
import { Tyre } from '../entities/tyre';
import { TyreRestApiService } from '../services/tyre-rest-api.service';
import { TyreChange } from '../entities/tyre-change';
import { format } from 'date-fns';
import { HttpErrorResponse } from '@angular/common/http';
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
	],
})
export class ManageTyreChangeComponent implements OnInit {
	tyreChangeForm = new FormGroup<TyreChangeForm>({
		date: new FormControl<Date>(new Date(), { nonNullable: true, validators: [Validators.required] }),
		kilometres: new FormControl<number | null>(null, { nonNullable: true, validators: [Validators.required] }),
		fromTyre: new FormControl<Tyre | null>(null, { nonNullable: true, validators: [Validators.required] }),
		toTyre: new FormControl<Tyre | null>(null, { nonNullable: true, validators: [Validators.required] }),
		description: new FormControl<string | null>(null),
	});
	tyres: Tyre[] = [];
	title: string = '';

	loading = false;
	protected vehicleId?: number;

	constructor(
		private user: UserService,
		private tyreApi: TyreRestApiService,
		public route: ActivatedRoute,
		public location: Location,
		public snackbar: MatSnackBar
	) {}

	ngOnInit(): void {
		if (this.route.snapshot.paramMap.has('vehicleId')) {
			this.vehicleId = +this.route.snapshot.paramMap.get('vehicleId')!;
			this.getTyres();
		} else {
			this.snackbar.open('Napaka med pridobivanjem podatkov.', 'OK');
			this.location.back();
		}
	}

	saveTyreChange(): void {}

	tyreUpdated(): void {}

	protected createTyreChangeEntity(): TyreChange {
		return {
			date: format(this.tyreChangeForm.value.date!, "yyyy-MM-dd'T'HH:mm:ss.SSSxxx"),
			description: this.tyreChangeForm.value.description ?? undefined,
			fromTyre: { id: this.tyreChangeForm.value.fromTyre!.id },
			kilometres: this.tyreChangeForm.value.kilometres!,
			toTyre: { id: this.tyreChangeForm.value.toTyre!.id },
			createdBy: this.user.email,
			modifiedBy: this.user.email,
		};
	}

	protected updateTyreDistance(tyreId: number, distanceToAdd: number): void {
		this.tyreApi.updateTyreDistance(this.vehicleId!, tyreId, distanceToAdd).subscribe({
			next: () => {
				this.tyreUpdated();
			},
			error: (err: HttpErrorResponse) => {
				this.snackbar.open(`Napaka pri shranjevanju prevoženih kilometrov (${err.status})`, 'OK');
				console.warn(err);
				this.location.back();
			},
		});
	}

	private getTyres(): void {
		this.tyreApi.getTyres(this.vehicleId!).subscribe({
			next: (value) => {
				this.tyres = value;
				setTimeout(() => {
					this.loading = false;
				}, 300);
			},
			error: (err) => {
				this.location.back();
				this.snackbar.open(`Napaka med pridobivanjem prevmatik (${err.status})`, 'OK');
				console.error('Error while getting tyres', err);
			},
		});
	}
}
