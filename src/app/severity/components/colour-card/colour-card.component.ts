import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Severity } from '../../../entities/severity';

@Component({
	selector: 'app-colour-card',
	templateUrl: './colour-card.component.html',
	styleUrls: ['./colour-card.component.scss'],
})
export class ColourCardComponent {
	@Input() severity?: Severity;
	@Output() onEdit = new EventEmitter<unknown>();
	@Output() onDelete = new EventEmitter<unknown>();
}
