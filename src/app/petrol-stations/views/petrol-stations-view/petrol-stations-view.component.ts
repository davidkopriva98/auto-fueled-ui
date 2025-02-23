import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { PetrolStationRestApiService } from '../../../services/petrol-station-rest-api.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Location } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { PetrolStationCardComponent } from '../../components/petrol-station-card/petrol-station-card.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { BaseComponent } from '../../../helpers/base-component';
import { rxResource } from '@angular/core/rxjs-interop';
import { AfNavbarComponent } from '../../../shared/components/af-navbar/af-navbar.component';
import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { MatDialog } from '@angular/material/dialog';
import { CreatePetrolStationComponent } from '../../dialogs/create-edit-petrol-station/create-petrol-station/create-petrol-station.component';
import { take } from 'rxjs';
import { AfSkeletonGridCardsComponent } from '../../../shared/components/skeletons/af-skeleton-grid-cards/af-skeleton-grid-cards.component';
import { skeletonFadeOut } from '../../../shared/animations/skeleton.animations';

@Component({
	selector: 'app-petrol-stations-view',
	templateUrl: './petrol-stations-view.component.html',
	styleUrls: ['./petrol-stations-view.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		PetrolStationCardComponent,
		MtxLoaderModule,
		MatButtonModule,
		MatIconModule,
		MatSnackBarModule,
		MatBottomSheetModule,
		AfNavbarComponent,
		AfCardComponent,
		AfGridComponent,
		AfSkeletonGridCardsComponent,
	],
	host: { class: 'page-column' },
	animations: [skeletonFadeOut],
})
export class PetrolStationsViewComponent extends BaseComponent {
	readonly gridColumns = computed(() => (this.deviceSize.isHandset() ? '1fr' : 'repeat(3, 1fr)'));
	readonly cardMargin = computed(() => (this.deviceSize.isHandset() ? 'medium' : 'extra-large'));
	readonly gridPadding = computed(() => (this.deviceSize.isHandset() ? 'large' : 'extra-large'));
	private petrolStationApi = inject(PetrolStationRestApiService);
	private snackbar = inject(MatSnackBar);
	private location = inject(Location);
	private readonly petrolStationsResource = rxResource({
		loader: () => this.petrolStationApi.getAllPetrolStations(),
	});
	readonly petrolStations = computed(() => {
		if (this.petrolStationsResource.hasValue()) {
			return this.petrolStationsResource.value() ?? [];
		}
		return [];
	});
	readonly isLoading = this.petrolStationsResource.isLoading;
	private dialog = inject(MatDialog);

	constructor() {
		super();

		effect(() => {
			if (this.petrolStationsResource.error()) {
				const error = this.petrolStationsResource.error() as HttpErrorResponse;
				console.error('Error while fetching petrol stations', error);
				this.snackbar.open(`Napaka (${error.status}) med pridobivanjem bencinskih postaj.`, 'OK');
				this.location.back();
			}
		});
	}

	protected openCreateDialog() {
		this.dialog
			.open(CreatePetrolStationComponent, { maxWidth: '80vw' })
			.afterClosed()
			.pipe(take(1))
			.subscribe((result) => {
				if (result) {
					this.petrolStationsResource.reload();
				}
			});
	}
}
