import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { take } from 'rxjs';

import { AfNavbarComponent } from '../../../components/af-navbar/af-navbar.component';
import { BaseComponent } from '../../../helpers/base-component';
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
	readonly isLoading = signal(false);
	private afDialog = inject(AfDialogService);
	private petrolStationLogosHolder = inject(PetrolStationLogosHolderService);
	readonly petrolStations = this.petrolStationLogosHolder.allPetrolStations;

	constructor() {
		super();
	}

	reload(): void {
		this.isLoading.set(true);
		this.petrolStationLogosHolder.reset();
		this.petrolStationLogosHolder.prefetchPetrolStations().subscribe(() => this.isLoading.set(false));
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
