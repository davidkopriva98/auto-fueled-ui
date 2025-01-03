import { ChangeDetectionStrategy, Component, effect, inject, signal, WritableSignal } from '@angular/core';
import { PetrolStation } from '../../entities/petrol-station';
import { PetrolStationRestApiService } from '../../services/petrol-station-rest-api.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Location } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { SkeletonPetrolStationCardComponent } from '../components/skeleton-petrol-station-card/skeleton-petrol-station-card.component';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { PetrolStationCardComponent } from '../components/petrol-station-card/petrol-station-card.component';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { ITEMS_ANIMATION, LIST_ANIMATION } from '../../animations/list-items.animation';
import { BaseComponent } from '../../helpers/base-component';
import { PageMode } from '../../helpers/page-mode.enum';

@Component({
    selector: 'app-all-petrol-stations',
    templateUrl: './all-petrol-stations.component.html',
    styleUrls: ['./all-petrol-stations.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        NavBarComponent,
        PetrolStationCardComponent,
        MtxLoaderModule,
        SkeletonPetrolStationCardComponent,
        MatButtonModule,
        RouterLink,
        MatIconModule,
        MatSnackBarModule,
        MatBottomSheetModule,
    ],
    animations: [ITEMS_ANIMATION, LIST_ANIMATION(50)]
})
export class AllPetrolStationsComponent extends BaseComponent {
	petrolStations: PetrolStation[] = [];
	loading: WritableSignal<boolean> = signal(true);

	skeletonPetrolStation = new Array(80);

	private petrolStationApi = inject(PetrolStationRestApiService);
	private snackbar = inject(MatSnackBar);
	private location = inject(Location);

	constructor() {
		super();

		effect(
			() => {
				this.pageProperties.set({
					title: this.title(),
					forceHide: false,
					mode: 'all-vehicles',
					vehicleId: -1,
					pageMode: PageMode.ALL_PETROL_STATIONS,
				});
			},
			{ allowSignalWrites: true },
		);

		this.getPetrolStations();
	}

	private getPetrolStations(): void {
		this.petrolStationApi.getAllPetrolStations().subscribe({
			next: (response) => {
				this.petrolStations = response;
				setTimeout(() => {
					this.loading.set(false);
				}, 250);
			},
			error: (err: HttpErrorResponse) => {
				console.error('Error while fetching petrol stations', err);
				this.snackbar.open(`Napaka (${err.status}) med pridobivanjem bencinskih postaj.`, 'OK');
				this.location.back();
			},
		});
	}
}
