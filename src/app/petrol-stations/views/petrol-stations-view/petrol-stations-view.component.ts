import { Location } from '@angular/common';
import { HttpErrorResponse, httpResource } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, effect, inject, untracked } from '@angular/core';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { take } from 'rxjs';

import { AfNavbarComponent } from '../../../components/af-navbar/af-navbar.component';
import { PetrolStation } from '../../../entities/petrol-station';
import { BaseComponent } from '../../../helpers/base-component';
import { PetrolStationRestApiService } from '../../../services/petrol-station-rest-api.service';
import { skeletonFadeOut } from '../../../shared/animations/skeleton.animations';
import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { AfSkeletonGridCardsComponent } from '../../../shared/components/skeletons/af-skeleton-grid-cards/af-skeleton-grid-cards.component';
import { DesiredDialogWidth } from '../../../shared/enums/desired-dialog-width';
import { AfDialogService } from '../../../shared/services/af-dialog.service';
import { PetrolStationCardComponent } from '../../components/petrol-station-card/petrol-station-card.component';
import { CreatePetrolStationComponent } from '../../dialogs/create-edit-petrol-station/create-petrol-station/create-petrol-station.component';
import { PetrolStationLogosHolderService } from '../../services/petrol-station-logos-holder.service';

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
	private petrolStationApi = inject(PetrolStationRestApiService);
	private snackbar = inject(MatSnackBar);
	private location = inject(Location);
	private readonly petrolStationsResource = httpResource<PetrolStation[]>(
		() => this.petrolStationApi.getAllPetrolStationsUrl,
	);
	readonly petrolStations = computed(() => {
		if (this.petrolStationsResource.hasValue()) {
			return this.petrolStationsResource.value() ?? [];
		}
		return [];
	});
	readonly isLoading = this.petrolStationsResource.isLoading;
	private afDialog = inject(AfDialogService);
	private petrolStationLogosHolder = inject(PetrolStationLogosHolderService);

	constructor() {
		super();

		effect(() => {
			if (this.petrolStations().length > 0) {
				this.petrolStations().forEach((petrolStation) => {
					this.petrolStationLogosHolder.addPetrolStationLogo(petrolStation.id!, petrolStation.image);
				});
				untracked(() => this.petrolStationLogosHolder.allPetrolStations).set(this.petrolStations());
			}
		});

		effect(() => {
			if (this.petrolStationsResource.error()) {
				const error = this.petrolStationsResource.error() as HttpErrorResponse;
				console.error('Error while fetching petrol stations', error);
				this.snackbar.open(`Napaka (${error.status}) med pridobivanjem bencinskih postaj.`, 'OK');
				this.location.back();
			}
		});
	}

	reload(): void {
		this.petrolStationLogosHolder.reset();
		this.petrolStationsResource.reload();
	}

	protected openCreateDialog() {
		this.afDialog
			.openDialog(CreatePetrolStationComponent, undefined, DesiredDialogWidth.EIGHTY)
			.afterClosed()
			.pipe(take(1))
			.subscribe((result) => {
				if (result) {
					this.reload();
				}
			});
	}
}
