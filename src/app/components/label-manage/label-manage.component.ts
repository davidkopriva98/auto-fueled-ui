import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { BehaviorSubject } from 'rxjs';

import { rotate } from '../../animations/animations';

//TODO remove this
@Component({
	selector: 'app-label-manage',
	templateUrl: './label-manage.component.html',
	styleUrls: ['./label-manage.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
	animations: [rotate],
	imports: [MatDividerModule, MatButtonModule, MatIconModule],
})
export class LabelManageComponent {
	@Input() title?: string;
	@Input() showToggle = false;
	@Input() showMagicButton = false;
	@Input() disable = false;
	@Output() toggled = new BehaviorSubject<boolean>(false);
	@Output() magicClicked = new EventEmitter<unknown>();
}
