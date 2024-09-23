import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Severity } from '../../../entities/severity';
import { DecimalPipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
	selector: 'app-colour-card',
	templateUrl: './colour-card.component.html',
	styleUrls: ['./colour-card.component.scss'],
	standalone: true,
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DecimalPipe, MatCardModule, MatIconModule, MatButtonModule],
})
export class ColourCardComponent {
	severity = input.required<Severity>();
	onEdit = output();
	onDelete = output();
}
