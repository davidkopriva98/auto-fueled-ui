import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
	selector: 'app-label-manage',
	templateUrl: './label-manage.component.html',
	styleUrls: ['./label-manage.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LabelManageComponent {
	@Input() title?: string;
}
