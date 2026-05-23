import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

import { Severity } from '../../../entities/severity';
import { SelectedVehicleService } from '../../../selected-vehicle/services/selected-vehicle.service';

@Component({
	selector: 'app-colour-card',
	templateUrl: './colour-card.component.html',
	styleUrls: ['./colour-card.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DecimalPipe, MatCardModule, MatIconModule, MatButtonModule],
})
export class ColourCardComponent {
	readonly severity = input.required<Severity>();
	protected selectedVehicleService = inject(SelectedVehicleService);
	readonly editClicked = output();
	readonly deleteClicked = output();
}
