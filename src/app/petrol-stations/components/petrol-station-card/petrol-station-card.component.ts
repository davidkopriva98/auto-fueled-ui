import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input, output, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { getTime, parseISO } from 'date-fns';
import { take } from 'rxjs';

import { PetrolStation } from '../../../entities/petrol-station';
import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { DesiredDialogWidth } from '../../../shared/enums/desired-dialog-width';
import { AfDialogService } from '../../../shared/services/af-dialog.service';
import {
	EditPetrolStationComponent
} from '../../dialogs/create-edit-petrol-station/edit-petrol-station/edit-petrol-station.component';

@Component({
	selector: 'app-petrol-station-card',
	templateUrl: './petrol-station-card.component.html',
	styleUrls: ['./petrol-station-card.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [MatCardModule, MatButtonModule, MatIconModule, NgOptimizedImage, AfCardComponent],
})
export class PetrolStationCardComponent {
	readonly petrolStation = input.required<PetrolStation>();
	readonly petrolStationImage = computed(() => `petrol-station/${this.petrolStation().id}/image.png`);
	readonly petrolStationVersion = computed(() => getTime(parseISO(this.petrolStation().modifiedAt!)));
	readonly imageFailedToLoad = signal(false);
	readonly reload = output();
	private afDialog = inject(AfDialogService);

	onImageError() {
		this.imageFailedToLoad.set(true);
	}

	protected openEditDialog() {
		this.afDialog
			.openDialog(EditPetrolStationComponent, { data: this.petrolStation() }, DesiredDialogWidth.EIGHTY)
			.afterClosed()
			.pipe(take(1))
			.subscribe((status) => {
				if (status) {
					this.reload.emit();
				}
			});
	}
}
