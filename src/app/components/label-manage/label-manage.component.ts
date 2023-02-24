import { ChangeDetectionStrategy, Component, Input, Output } from '@angular/core';
import { rotate } from '../../animations';
import { BehaviorSubject } from 'rxjs';

@Component({
	selector: 'app-label-manage',
	templateUrl: './label-manage.component.html',
	styleUrls: ['./label-manage.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
	animations: [rotate],
})
export class LabelManageComponent {
	@Input() title?: string;
	@Input() showToggle = false;
	@Output() toggled = new BehaviorSubject<boolean>(false);
}
