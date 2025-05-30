import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { PetrolStation } from '../../../entities/petrol-station';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { EditPetrolStationComponent } from '../../dialogs/create-edit-petrol-station/edit-petrol-station/edit-petrol-station.component';
import { AfDialogService } from '../../../shared/services/af-dialog.service';
import { DesiredDialogWidth } from '../../../shared/enums/desired-dialog-width';
import { NgOptimizedImage } from '@angular/common';
import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { take } from 'rxjs';

@Component({
	selector: 'app-petrol-station-card',
	templateUrl: './petrol-station-card.component.html',
	styleUrls: ['./petrol-station-card.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [MatCardModule, MatButtonModule, MatIconModule, NgOptimizedImage, AfCardComponent],
})
export class PetrolStationCardComponent {
	readonly petrolStation = input.required<PetrolStation>();
	readonly imgWidth = computed(() => this.petrolStation().image?.tags?.width);
	readonly imgHeight = computed(() => this.petrolStation().image?.tags?.height);

	readonly reload = output();

	private afDialog = inject(AfDialogService);

	protected openEditDialog() {
		this.afDialog
			.openDialog(EditPetrolStationComponent, { data: this.petrolStation() }, DesiredDialogWidth.EIGHTY)
			.afterClosed()
			.pipe(take(1))
			.subscribe(() => this.reload.emit());
	}
}
