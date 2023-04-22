import { Component, Input } from '@angular/core';
import { Tyre } from '../../entities/tyre';
import { TyreType } from '../../helpers/tyre-type';

@Component({
	selector: 'app-tyre-card',
	templateUrl: './tyre-card.component.html',
	styleUrls: ['./tyre-card.component.scss'],
})
export class TyreCardComponent {
	@Input() tyre!: Tyre;
	protected readonly TyreType = TyreType;
}
