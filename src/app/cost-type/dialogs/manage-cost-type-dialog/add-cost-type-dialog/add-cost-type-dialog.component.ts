import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ManageCostTypeDialogComponent } from '../manage-cost-type-dialog.component';
import { CostType } from '../../../entities/cost-type';
import { MatDialogModule } from '@angular/material/dialog';
import { ReactiveFormsModule } from '@angular/forms';
import { MatError, MatFormField, MatHint, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatButton } from '@angular/material/button';

@Component({
	selector: 'app-add-cost-type-dialog',
	standalone: true,
	imports: [ReactiveFormsModule, MatFormField, MatInput, MatDialogModule, MatButton, MatError, MatHint, MatLabel],
	templateUrl: '../manage-cost-type-dialog.component.html',
	styleUrl: '../manage-cost-type-dialog.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddCostTypeDialogComponent extends ManageCostTypeDialogComponent {
	constructor() {
		super();
		this.title = 'Ustvari nov tip stroška';
	}

	protected override saveCostType() {
		super.saveCostType();
		if (this.costTypeForm.valid) {
			const costType: CostType = this.costTypeForm.value as CostType;
			this.costTypeApi.postCostType(costType).subscribe({
				next: (response) => {
					console.log('Cost type successfully added');
					this.matDialog.close(response.body);
				},
				error: (err) => {
					console.error('Error while creating cost type.', err);
					this.matDialog.close(undefined);
				},
			});
		}
	}
}
