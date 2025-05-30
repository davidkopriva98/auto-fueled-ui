import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { rotate } from '../../animations/animations';
import { BehaviorSubject } from 'rxjs';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { NgIf } from '@angular/common';
import { MatDividerModule } from '@angular/material/divider';

//TODO remove this
@Component({
	selector: 'app-label-manage',
	templateUrl: './label-manage.component.html',
	styleUrls: ['./label-manage.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
	animations: [rotate],
	imports: [MatDividerModule, NgIf, MatButtonModule, MatIconModule],
})
export class LabelManageComponent {
	@Input() title?: string;
	@Input() showToggle = false;
	@Input() showMagicButton = false;
	@Input() disable: boolean = false;
	@Output() toggled = new BehaviorSubject<boolean>(false);
	@Output() magicClicked = new EventEmitter<unknown>();
}
