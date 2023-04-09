import { Component, Input } from '@angular/core';
import { Tyre } from '../../entities/tyre';

@Component({
	selector: 'app-tyre-card',
	templateUrl: './tyre-card.component.html',
	styleUrls: ['./tyre-card.component.scss'],
})
export class TyreCardComponent {
	@Input() tyre!: Tyre;
}
