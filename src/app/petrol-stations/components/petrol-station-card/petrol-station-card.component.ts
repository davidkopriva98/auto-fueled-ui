import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { PetrolStation } from '../../../entities/petrol-station';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { EditPetrolStationComponent } from '../../dialogs/create-edit-petrol-station/edit-petrol-station/edit-petrol-station.component';
import { AfDialogService } from '../../../shared/services/af-dialog.service';
import { DesiredDialogWidth } from '../../../shared/enums/desired-dialog-width';

@Component({
	selector: 'app-petrol-station-card',
	templateUrl: './petrol-station-card.component.html',
	styleUrls: ['./petrol-station-card.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [MatCardModule, MatButtonModule, MatIconModule],
})
export class PetrolStationCardComponent {
	readonly petrolStation = input.required<PetrolStation>();

	private afDialog = inject(AfDialogService);

	protected openEditDialog() {
		this.afDialog.openDialog(EditPetrolStationComponent, { data: this.petrolStation() }, DesiredDialogWidth.EIGHTY);
	}
}
