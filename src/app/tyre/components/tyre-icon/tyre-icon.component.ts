import { Component, Input } from '@angular/core';
import { TyreType } from '../../helpers/tyre-type';

@Component({
	selector: 'app-tyre-icon',
	templateUrl: './tyre-icon.component.html',
	styleUrls: ['./tyre-icon.component.scss'],
})
export class TyreIconComponent {
	@Input() type?: TyreType;
	protected readonly TyreType = TyreType;
}
