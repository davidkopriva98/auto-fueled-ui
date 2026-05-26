import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatError, MatFormField, MatHint, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';

import { MatSnackBar } from '@angular/material/snack-bar';

import { ManageCostItemDialogComponent } from '../../../cost/dialog/manage-cost-item-dialog/manage-cost-item-dialog.component';
import { CostTypeForm } from '../../entities/cost-type-form';
import { CostTypeRestApiService } from '../../services/cost-type-rest-api.service';

@Component({
	selector: 'app-manage-cost-type-dialog',
	imports: [ReactiveFormsModule, MatFormField, MatInput, MatDialogModule, MatButton, MatError, MatHint, MatLabel],
	templateUrl: './create-edit-cost-type-dialog.component.html',
	styleUrl: './create-edit-cost-type-dialog.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'af-dialog' },
})
export class CreateEditCostTypeDialogComponent {
	protected title = signal('');
	protected costTypeForm = new FormGroup<CostTypeForm>({
		name: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.maxLength(255)] }),
	});
	protected costTypeApi = inject(CostTypeRestApiService);
	protected matDialog = inject<MatDialogRef<ManageCostItemDialogComponent>>(MatDialogRef);
	protected snackBar = inject(MatSnackBar);

	protected saveCostType(): void {
		this.costTypeForm.markAllAsTouched();
	}
}
