import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TyreChange } from '../entities/tyre-change';
import { TyreChangeRestApiService } from '../services/tyre-change-rest-api.service';

@Component({
	selector: 'app-all-changes',
	templateUrl: './all-changes.component.html',
	styleUrls: ['./all-changes.component.scss'],
})
export class AllChangesComponent implements OnInit {
	tyreChanges: TyreChange[] = [];
	loading = true;
	private vehicleId?: number;

	constructor(
		private route: ActivatedRoute,
		private location: Location,
		private tyreChangeApi: TyreChangeRestApiService,
		protected snackbar: MatSnackBar
	) {}

	ngOnInit(): void {
		if (this.route.snapshot.paramMap.has('vehicleId')) {
			this.vehicleId = +this.route.snapshot.paramMap.get('vehicleId')!;
			this.getTyreChanges();
		} else {
			console.error('Route has no vehicle id.');
			this.snackbar.open('Zgodila se je napaka.');
			this.location.back();
		}
	}

	private getTyreChanges(): void {
		this.tyreChangeApi.getTyreChanges(this.vehicleId!).subscribe({
			next: (value) => {
				this.tyreChanges = value;
				setTimeout(() => {
					this.loading = false;
				}, 300);
			},
			error: (err) => {
				this.location.back();
				this.snackbar.open(`Napaka med pridobivanjem menjav prevmatik (${err.status})`, 'OK');
				console.error('Error while getting tyres changes', err);
			},
		});
	}
}
