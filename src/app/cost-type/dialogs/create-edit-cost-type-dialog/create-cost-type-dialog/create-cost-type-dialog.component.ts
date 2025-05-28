import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CreateEditCostTypeDialogComponent } from '../create-edit-cost-type-dialog.component';
import { CostType } from '../../../entities/cost-type';
import { MatDialogModule } from '@angular/material/dialog';
import { ReactiveFormsModule } from '@angular/forms';
import { MatError, MatFormField, MatHint, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatButton } from '@angular/material/button';

@Component({
	selector: 'app-create-cost-type-dialog',
	imports: [ReactiveFormsModule, MatFormField, MatInput, MatDialogModule, MatButton, MatError, MatHint, MatLabel],
	templateUrl: '../create-edit-cost-type-dialog.component.html',
	styleUrl: '../create-edit-cost-type-dialog.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CreateCostTypeDialogComponent extends CreateEditCostTypeDialogComponent {
	constructor() {
		super();
		this.title.set('Ustvari nov tip stroška');
	}

	protected override saveCostType() {
		super.saveCostType();
		if (this.costTypeForm.valid) {
			const costType: CostType = this.costTypeForm.value as CostType;
			this.costTypeApi.postCostType(costType).subscribe({
				next: (response) => {
					console.log('Cost type successfully added');
					this.matDialog.close(true);
				},
				error: (err) => {
					console.error('Error while creating cost type.', err);
					this.matDialog.close(false);
				},
			});
		}
	}
}
