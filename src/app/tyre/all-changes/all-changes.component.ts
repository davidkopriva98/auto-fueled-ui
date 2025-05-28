import { ChangeDetectionStrategy, Component, inject, Input, OnInit, signal, WritableSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Location, NgOptimizedImage } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TyreChange } from '../entities/tyre-change';
import { TyreChangeRestApiService } from '../services/tyre-change-rest-api.service';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { TyreChangeCardComponent } from '../components/tyre-change-card/tyre-change-card.component';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { ITEMS_ANIMATION, LIST_ANIMATION } from '../../animations/list-items.animation';
import { MatDialog } from '@angular/material/dialog';
import { MatProgressSpinner } from '@angular/material/progress-spinner';

@Component({
	selector: 'app-all-changes',
	templateUrl: './all-changes.component.html',
	styleUrls: ['./all-changes.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		MtxLoaderModule,
		TyreChangeCardComponent,
		MatButtonModule,
		RouterLink,
		MatIconModule,
		NgOptimizedImage,
		MatProgressSpinner,
	],
	animations: [ITEMS_ANIMATION, LIST_ANIMATION()],
})
export class AllChangesComponent implements OnInit {
	tyreChanges: WritableSignal<TyreChange[]> = signal([]);
	loading: WritableSignal<boolean> = signal(true);

	@Input() vehicleId!: number;

	protected snackbar = inject(MatSnackBar);
	protected tyreChangeApi = inject(TyreChangeRestApiService);
	protected location = inject(Location);

	//TODO private afDialog = inject(AfDialogService);
	protected dialog = inject(MatDialog);

	constructor() {}

	ngOnInit(): void {
		this.vehicleId = +this.vehicleId;
		if (this.vehicleId) {
			this.getTyreChanges();
		} else {
			console.error('Route has no vehicle id.');
			this.snackbar.open('Zgodila se je napaka. Neveljaven URL naslov');
			this.location.back();
		}
	}

	private getTyreChanges(): void {
		this.tyreChangeApi.getTyreChanges(this.vehicleId!).subscribe({
			next: (value) => {
				this.tyreChanges.set(value);
				setTimeout(() => {
					this.loading.set(false);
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
