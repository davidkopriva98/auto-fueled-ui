import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { MatDialogActions, MatDialogContent, MatDialogTitle } from '@angular/material/dialog';
import { ReactiveFormsModule } from '@angular/forms';
import { LabelManageComponent } from '../../../../components/label-manage/label-manage.component';
import { MatError, MatFormField, MatHint, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { NgIf, UpperCasePipe } from '@angular/common';
import { CdkTextareaAutosize } from '@angular/cdk/text-field';
import { MatButton } from '@angular/material/button';
import { ManageCostItemDialogComponent } from '../manage-cost-item-dialog.component';
import { CostItem } from '../../../entities/cost-item';
import { DIALOG_DATA } from '@angular/cdk/dialog';

@Component({
    selector: 'app-edit-cost-item-dialog',
    imports: [
        MatDialogTitle,
        MatDialogContent,
        ReactiveFormsModule,
        LabelManageComponent,
        MatError,
        MatFormField,
        MatHint,
        MatInput,
        MatLabel,
        NgIf,
        MatSuffix,
        CdkTextareaAutosize,
        MatDialogActions,
        MatButton,
        UpperCasePipe,
    ],
    templateUrl: '../manage-cost-item-dialog.component.html',
    styleUrl: '../manage-cost-item-dialog.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class EditCostItemDialogComponent extends ManageCostItemDialogComponent {
	private data = inject<CostItem>(DIALOG_DATA);

	constructor() {
		super();
		this.confirmButton = 'Spremeni';

		effect(() => {
			this.costItemForm.patchValue(this.data);
		});
	}
}
