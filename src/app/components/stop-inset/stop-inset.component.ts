import { Component, Input } from '@angular/core';
import { Stop } from '../../entities/stop';

@Component({
	selector: 'app-stop-inset',
	templateUrl: './stop-inset.component.html',
	styleUrls: ['./stop-inset.component.scss'],
})
export class StopInsetComponent {
	@Input() stop?: Stop;
	@Input() detailView = false;
}
