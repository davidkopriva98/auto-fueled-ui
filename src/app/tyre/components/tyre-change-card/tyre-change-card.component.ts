import { Component, Input } from '@angular/core';
import { TyreChange } from '../../entities/tyre-change';
import { TyreType } from '../../helpers/tyre-type';

@Component({
	selector: 'app-tyre-change-card',
	templateUrl: './tyre-change-card.component.html',
	styleUrls: ['./tyre-change-card.component.scss'],
})
export class TyreChangeCardComponent {
	@Input() tyreChange!: TyreChange;
	protected readonly TyreType = TyreType;
}
