import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { TyreForm } from '../entities/tyre-form';
import { TyreType } from '../helpers/tyre-type';
import { Tyre } from '../entities/tyre';
import { UserService } from '../../services/user.service';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
	selector: 'app-manage-tyre',
	templateUrl: './manage-tyre.component.html',
	styleUrls: ['./manage-tyre.component.scss'],
})
export class ManageTyreComponent implements OnInit {
	tyreForm = new FormGroup<TyreForm>({
		make: new FormControl(null, { nonNullable: true, validators: [Validators.required] }),
		model: new FormControl(null, { nonNullable: true, validators: [Validators.required] }),
		size: new FormControl(null, { nonNullable: true, validators: [Validators.required] }),
		type: new FormControl(null, { nonNullable: true, validators: [Validators.required] }),
		distanceDriven: new FormControl(
			{ value: 0, disabled: true },
			{ nonNullable: true, validators: [Validators.required] }
		),
		description: new FormControl(null),
	});
	loading = false;
	protected vehicleId?: number;
	protected readonly TyreType = TyreType;

	constructor(
		private user: UserService,
		public route: ActivatedRoute,
		public location: Location,
		public snackbar: MatSnackBar
	) {}

	ngOnInit(): void {
		if (this.route.snapshot.paramMap.has('vehicleId')) {
			this.vehicleId = +this.route.snapshot.paramMap.get('vehicleId')!;
		} else {
			this.snackbar.open('Napaka med pridobivanjem podatkov.', 'OK');
			this.location.back();
		}
	}

	saveTyre(): void {}

	protected createTyreEntity(): Tyre {
		return {
			make: this.tyreForm.value.make!,
			type: this.tyreForm.value.type!,
			size: this.tyreForm.value.size!,
			description: this.tyreForm.value.description?.trim() ?? undefined,
			model: this.tyreForm.value.model!,
			distanceDriven: this.tyreForm.controls.distanceDriven.value!,
			createdBy: this.user.email!,
			modifiedBy: this.user.email!,
		};
	}
}
