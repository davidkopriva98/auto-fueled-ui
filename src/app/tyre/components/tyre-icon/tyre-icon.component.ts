import { Component, Input } from '@angular/core';
import { TyreType } from '../../helpers/tyre-type';
import { NgSwitch, NgSwitchCase, NgOptimizedImage } from '@angular/common';

@Component({
    selector: 'app-tyre-icon',
    templateUrl: './tyre-icon.component.html',
    styleUrls: ['./tyre-icon.component.scss'],
    standalone: true,
    imports: [
        NgSwitch,
        NgSwitchCase,
        NgOptimizedImage,
    ],
})
export class TyreIconComponent {
	@Input() type?: TyreType;
	protected readonly TyreType = TyreType;
}
