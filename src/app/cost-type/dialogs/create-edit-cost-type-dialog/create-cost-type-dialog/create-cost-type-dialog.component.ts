import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatError, MatFormField, MatHint, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatSnackBarModule } from '@angular/material/snack-bar';

import { CostType } from '../../../entities/cost-type';
import { CreateEditCostTypeDialogComponent } from '../create-edit-cost-type-dialog.component';

@Component({
	selector: 'app-create-cost-type-dialog',
	imports: [
		ReactiveFormsModule,
		MatFormField,
		MatInput,
		MatDialogModule,
		MatButton,
		MatError,
		MatHint,
		MatLabel,
		MatSnackBarModule,
	],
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
				next: () => {
					this.snackBar.open('Tip stroška uspešno ustvarjen.', 'OK');
					this.matDialog.close(true);
				},
				error: (err) => {
					this.snackBar.open('Napaka pri ustvarjanju tipa stroška.', 'OK');
					console.error('Error while creating cost type.', err);
					this.matDialog.close(false);
				},
			});
		}
	}
}
