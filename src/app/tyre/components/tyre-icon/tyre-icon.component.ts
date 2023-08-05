import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { TyreType } from '../../helpers/tyre-type';
import { NgOptimizedImage, NgSwitch, NgSwitchCase } from '@angular/common';

@Component({
	selector: 'app-tyre-icon',
	templateUrl: './tyre-icon.component.html',
	styleUrls: ['./tyre-icon.component.scss'],
	standalone: true,
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgSwitch, NgSwitchCase, NgOptimizedImage],
})
export class TyreIconComponent {
	@Input({ required: true }) type!: TyreType;
	protected readonly TyreType = TyreType;
}
