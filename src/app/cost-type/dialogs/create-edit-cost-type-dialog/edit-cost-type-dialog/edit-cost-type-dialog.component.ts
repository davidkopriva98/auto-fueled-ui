import { DIALOG_DATA } from '@angular/cdk/dialog';
import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatError, MatFormField, MatHint, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatSnackBarModule } from '@angular/material/snack-bar';

import { CostType } from '../../../entities/cost-type';
import { CreateEditCostTypeDialogComponent } from '../create-edit-cost-type-dialog.component';

@Component({
	selector: 'app-edit-cost-type-dialog',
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
export class EditCostTypeDialogComponent extends CreateEditCostTypeDialogComponent implements OnInit {
	private data = inject<CostType>(DIALOG_DATA);

	constructor() {
		super();
		this.title.set('Uredi vrsto stroška');
	}

	ngOnInit(): void {
		this.costTypeForm.patchValue(this.data);
	}

	protected override saveCostType() {
		super.saveCostType();
		if (this.costTypeForm.valid) {
			const costType: CostType = this.costTypeForm.value as CostType;
			this.costTypeApi.putCostType(this.data.id!, costType).subscribe({
				next: () => {
					this.snackBar.open('Tip stroška uspešno posodobljen.', 'OK');
					this.matDialog.close(true);
				},
				error: (err) => {
					this.snackBar.open('Napaka pri posodabljanju tipa stroška.', 'OK');
					console.error('Error while updating cost type.', err);
					this.matDialog.close(false);
				},
			});
		}
	}
}
