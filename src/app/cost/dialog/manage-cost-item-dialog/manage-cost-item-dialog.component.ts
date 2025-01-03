import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatDialogActions, MatDialogContent, MatDialogRef, MatDialogTitle } from '@angular/material/dialog';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CostItemForm } from '../../entities/cost-item-form';
import { LabelManageComponent } from '../../../components/label-manage/label-manage.component';
import { MatError, MatFormField, MatHint, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { NgIf, UpperCasePipe } from '@angular/common';
import { CdkTextareaAutosize } from '@angular/cdk/text-field';
import { MatButton } from '@angular/material/button';
import { CostItem } from '../../entities/cost-item';
import { UserService } from '../../../services/user.service';

@Component({
    selector: 'app-manage-cost-item-dialog',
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
    templateUrl: './manage-cost-item-dialog.component.html',
    styleUrl: './manage-cost-item-dialog.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ManageCostItemDialogComponent {
	protected confirmButton!: string;
	protected costItemForm = new FormGroup<CostItemForm>({
		description: new FormControl(null, { validators: Validators.maxLength(255) }),
		name: new FormControl('', { validators: [Validators.maxLength(255), Validators.required], nonNullable: true }),
		price: new FormControl(null, { validators: Validators.pattern('[0-9.,]*') }),
		quantity: new FormControl(1, {
			validators: [Validators.required, Validators.pattern('[0-9.,]*')],
			nonNullable: true,
		}),
		sumPrice: new FormControl(null),
	});
	protected matDialog = inject<MatDialogRef<ManageCostItemDialogComponent>>(MatDialogRef);
	protected user = inject(UserService);

	protected onCancel() {
		this.matDialog.close(undefined);
	}

	protected onSave() {
		this.costItemForm.markAllAsTouched();
		if (this.costItemForm.controls.price.valid && this.costItemForm.controls.quantity.valid) {
			this.costItemForm.controls.sumPrice.setValue(this.costItemForm.value.price! * this.costItemForm.value.quantity!);
			if (this.costItemForm.valid) {
				const costItem: CostItem = {
					description: this.costItemForm.value.description ?? undefined,
					name: this.costItemForm.value.name!,
					price: this.costItemForm.value.price!,
					quantity: this.costItemForm.value.quantity!,
					sumPrice: this.costItemForm.value.sumPrice!,
					createdBy: this.user.email!,
					modifiedBy: this.user.email!,
				};
				this.matDialog.close(costItem);
			}
		}
	}
}
