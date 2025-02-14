import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { PetrolStation } from '../../../entities/petrol-station';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog } from '@angular/material/dialog';
import { EditPetrolStationComponent } from '../../dialogs/create-edit-petrol-station/edit-petrol-station/edit-petrol-station.component';

@Component({
	selector: 'app-petrol-station-card',
	templateUrl: './petrol-station-card.component.html',
	styleUrls: ['./petrol-station-card.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [MatCardModule, MatButtonModule, MatIconModule],
})
export class PetrolStationCardComponent {
	readonly petrolStation = input.required<PetrolStation>();

	private dialog = inject(MatDialog);

	protected openEditDialog() {
		this.dialog.open(EditPetrolStationComponent, { maxWidth: '80vw', data: this.petrolStation() });
	}
}
