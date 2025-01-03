import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SeverityRestApiService } from '../../services/severity-rest-api.service';
import { Severity } from '../../../entities/severity';
import { MtxColorpickerModule } from '@ng-matero/extensions/colorpicker';
import { QuickCreateSeverityForm } from '../../../entities/quick-create-severity-form';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';

@Component({
    selector: 'app-colour-severity-dialog',
    templateUrl: './quick-create-severity-dialog.component.html',
    styleUrls: ['./quick-create-severity-dialog.component.scss'],
    imports: [
        ReactiveFormsModule,
        MtxColorpickerModule,
        MatDialogModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
    ]
})
export class QuickCreateSeverityDialogComponent {
	severityForm = new FormGroup<QuickCreateSeverityForm>({
		veryGreen: new FormControl(null, { nonNullable: true, validators: Validators.required }),
		green: new FormControl(null, { nonNullable: true, validators: Validators.required }),
		yellow: new FormControl(null, { nonNullable: true, validators: Validators.required }),
		orange: new FormControl(null, { nonNullable: true, validators: Validators.required }),
	});

	constructor(
		@Inject(MAT_DIALOG_DATA) public data: { title: string; vehicleId: number },
		private severityApi: SeverityRestApiService,
		private dialogRef: MatDialogRef<QuickCreateSeverityDialogComponent>
	) {}

	saveColours(): void {
		if (this.severityForm.valid) {
			let severities = [
				this.prepareSeverityEntity(undefined, this.severityForm.value.veryGreen!, '#57bb8a'),
				this.prepareSeverityEntity(this.severityForm.value.veryGreen!, this.severityForm.value.green!, '#6aa84f'),
				this.prepareSeverityEntity(this.severityForm.value.green!, this.severityForm.value.yellow!, '#ffd666'),
				this.prepareSeverityEntity(this.severityForm.value.yellow!, this.severityForm.value.orange!, '#e69138'),
				this.prepareSeverityEntity(this.severityForm.value.orange!, undefined, '#e67c73'),
			];
			this.createColour(severities.pop()!, severities);
		}
	}

	createColour(severity: Severity, severities: Severity[]): void {
		this.severityApi.postSeverity(this.data.vehicleId, severity).subscribe({
			next: (value) => {
				if (severities.length > 0) {
					this.createColour(severities.pop()!, severities);
				} else {
					this.dialogRef.close(true);
				}
			},
			error: (err) => {
				console.error('Error while saving severity', err);
				this.dialogRef.close(false);
			},
		});
	}

	private prepareSeverityEntity(min: number | undefined, max: number | undefined, colour: string): Severity {
		return {
			hex: colour,
			min: min,
			max: max,
		};
	}
}
