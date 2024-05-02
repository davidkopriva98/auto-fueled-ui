import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatError, MatFormField, MatHint, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButton } from '@angular/material/button';
import { ManageCostTypeDialogComponent } from '../manage-cost-type-dialog.component';
import { DIALOG_DATA } from '@angular/cdk/dialog';
import { CostType } from '../../../entities/cost-type';

@Component({
	selector: 'app-edit-cost-type-dialog',
	standalone: true,
	imports: [ReactiveFormsModule, MatFormField, MatInput, MatDialogModule, MatButton, MatError, MatHint, MatLabel],
	templateUrl: '../manage-cost-type-dialog.component.html',
	styleUrl: '../manage-cost-type-dialog.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EditCostTypeDialogComponent extends ManageCostTypeDialogComponent implements OnInit {
	private data = inject<CostType>(DIALOG_DATA);
	constructor() {
		super();
		this.title = 'Uredi vrsto stroška';
	}

	ngOnInit(): void {
		this.costTypeForm.patchValue(this.data);
	}

	protected override saveCostType() {
		super.saveCostType();
		if (this.costTypeForm.valid) {
			const costType: CostType = this.costTypeForm.value as CostType;
			this.costTypeApi.putCostType(this.data.id!, costType).subscribe({
				next: (value) => {
					console.log('Cost type successfully updated');
					this.matDialog.close(value.body);
				},
				error: (err) => {
					console.error('Error while updating cost type.', err);
					this.matDialog.close(undefined);
				},
			});
		}
	}
}
