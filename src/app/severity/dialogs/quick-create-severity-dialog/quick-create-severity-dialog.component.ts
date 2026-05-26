import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MtxColorpickerModule } from '@ng-matero/extensions/colorpicker';

import { QuickCreateSeverityForm } from '../../../entities/quick-create-severity-form';
import { Severity } from '../../../entities/severity';
import { SeverityRestApiService } from '../../services/severity-rest-api.service';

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
		MatSnackBarModule,
	],
})
export class QuickCreateSeverityDialogComponent {
	severityForm = new FormGroup<QuickCreateSeverityForm>({
		veryGreen: new FormControl(null, { nonNullable: true, validators: Validators.required }),
		green: new FormControl(null, { nonNullable: true, validators: Validators.required }),
		yellow: new FormControl(null, { nonNullable: true, validators: Validators.required }),
		orange: new FormControl(null, { nonNullable: true, validators: Validators.required }),
	});

	public data = inject<{ title: string; vehicleId: number }>(MAT_DIALOG_DATA);
	private severityApi = inject(SeverityRestApiService);
	private dialogRef = inject<MatDialogRef<QuickCreateSeverityDialogComponent>>(MatDialogRef);
	private snackBar = inject(MatSnackBar);

	saveColours(): void {
		if (this.severityForm.valid) {
			const severities = [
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
			next: () => {
				if (severities.length > 0) {
					this.createColour(severities.pop()!, severities);
				} else {
					this.snackBar.open('Barvna lestvica uspešno ustvarjena.', 'OK');
					this.dialogRef.close(true);
				}
			},
			error: (err) => {
				this.snackBar.open('Napaka pri shranjevanju barvne lestvice.', 'OK');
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
