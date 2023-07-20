import { Component, OnInit } from '@angular/core';
import { Tyre } from '../entities/tyre';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Location, NgIf, NgFor } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TyreRestApiService } from '../services/tyre-rest-api.service';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { TyreCardComponent } from '../components/tyre-card/tyre-card.component';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';

@Component({
    selector: 'app-all-tyres',
    templateUrl: './all-tyres.component.html',
    styleUrls: ['./all-tyres.component.scss'],
    standalone: true,
    imports: [
        NgIf,
        MtxLoaderModule,
        NgFor,
        TyreCardComponent,
        MatButtonModule,
        RouterLink,
        MatIconModule,
    ],
})
export class AllTyresComponent implements OnInit {
	tyres: Tyre[] = [];
	loading = true;
	private vehicleId?: number;

	constructor(
		private route: ActivatedRoute,
		private location: Location,
		private tyreApi: TyreRestApiService,
		protected snackbar: MatSnackBar
	) {}

	ngOnInit(): void {
		if (this.route.snapshot.paramMap.has('vehicleId')) {
			this.vehicleId = +this.route.snapshot.paramMap.get('vehicleId')!;
			this.getTyres();
		} else {
			console.error('Route has no vehicle id.');
			this.snackbar.open('Zgodila se je napaka.');
			this.location.back();
		}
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
