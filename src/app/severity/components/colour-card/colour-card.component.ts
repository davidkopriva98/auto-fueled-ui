import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Severity } from '../../../entities/severity';
import { DecimalPipe, NgIf } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
	selector: 'app-colour-card',
	templateUrl: './colour-card.component.html',
	styleUrls: ['./colour-card.component.scss'],
	standalone: true,
	imports: [NgIf, DecimalPipe, MatCardModule, MatIconModule, MatButtonModule],
})
export class ColourCardComponent {
	@Input() severity?: Severity;
	@Output() onEdit = new EventEmitter<unknown>();
	@Output() onDelete = new EventEmitter<unknown>();
}
