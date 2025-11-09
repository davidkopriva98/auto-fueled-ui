import { CdkTextareaAutosize } from '@angular/cdk/text-field';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatDialogActions, MatDialogContent, MatDialogTitle } from '@angular/material/dialog';
import { MatError, MatFormField, MatHint, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';

import { ManageCostItemDialogComponent } from '../manage-cost-item-dialog.component';

@Component({
	selector: 'app-add-cost-item-dialog',
	imports: [
		MatDialogTitle,
		MatDialogContent,
		ReactiveFormsModule,
		MatError,
		MatFormField,
		MatHint,
		MatInput,
		MatLabel,
		MatSuffix,
		CdkTextareaAutosize,
		MatDialogActions,
		MatButton,
	],
	templateUrl: '../manage-cost-item-dialog.component.html',
	styleUrl: '../manage-cost-item-dialog.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddCostItemDialogComponent extends ManageCostItemDialogComponent {
	constructor() {
		super();
		this.confirmButton = 'Dodaj';
	}
}
