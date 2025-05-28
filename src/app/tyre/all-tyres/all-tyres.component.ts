import { ChangeDetectionStrategy, Component, Input, OnInit, signal, WritableSignal } from '@angular/core';
import { Tyre } from '../entities/tyre';
import { RouterLink } from '@angular/router';
import { Location, NgOptimizedImage } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TyreRestApiService } from '../services/tyre-rest-api.service';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { TyreCardComponent } from '../components/tyre-card/tyre-card.component';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { ITEMS_ANIMATION, LIST_ANIMATION } from '../../animations/list-items.animation';
import { MatProgressSpinner } from '@angular/material/progress-spinner';

@Component({
	selector: 'app-all-tyres',
	templateUrl: './all-tyres.component.html',
	styleUrls: ['./all-tyres.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		MtxLoaderModule,
		TyreCardComponent,
		MatButtonModule,
		RouterLink,
		MatIconModule,
		NgOptimizedImage,
		MatProgressSpinner,
	],
	animations: [ITEMS_ANIMATION, LIST_ANIMATION()],
})
export class AllTyresComponent implements OnInit {
	activeTyres: WritableSignal<Tyre[]> = signal([]);
	retiredTyres: WritableSignal<Tyre[]> = signal([]);

	loading: WritableSignal<boolean> = signal(true);
	@Input({ required: true }) vehicleId!: number;

	constructor(
		private location: Location,
		private tyreApi: TyreRestApiService,
		protected snackbar: MatSnackBar,
	) {}

	ngOnInit(): void {
		this.vehicleId = +this.vehicleId;
		if (this.vehicleId == null) {
			console.error('Route has no vehicle id.');
			this.snackbar.open('Zgodila se je napaka. Neveljaven URL naslov.');
			this.location.back();
		}
		this.getTyres();
	}

	reloadTyres(really: boolean): void {
		if (really) {
			this.getTyres();
		}
	}

	private getTyres(): void {
		this.tyreApi.getTyres(this.vehicleId!).subscribe({
			next: (value) => {
				this.activeTyres.set(value.active);
				this.retiredTyres.set(value.retired);
				setTimeout(() => {
					this.loading.set(false);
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
