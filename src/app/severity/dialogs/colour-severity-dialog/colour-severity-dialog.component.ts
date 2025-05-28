import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SeverityForm } from '../../../entities/severity-form';
import { SeverityRestApiService } from '../../services/severity-rest-api.service';
import { Severity } from '../../../entities/severity';
import { MtxColorpickerModule } from '@ng-matero/extensions/colorpicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
	selector: 'app-colour-severity-dialog',
	templateUrl: './colour-severity-dialog.component.html',
	styleUrls: ['./colour-severity-dialog.component.scss'],
	imports: [
		ReactiveFormsModule,
		MtxColorpickerModule,
		MatDialogModule,
		MatFormFieldModule,
		MatInputModule,
		MatButtonModule,
	],
})
export class ColourSeverityDialogComponent {
	severityForm = new FormGroup<SeverityForm>({
		min: new FormControl(null),
		max: new FormControl(null),
		hex: new FormControl('', { nonNullable: true, validators: Validators.required }),
	});
	public data = inject<{ title: string; severity?: Severity; vehicleId: number }>(MAT_DIALOG_DATA);
	private readonly oldColourSeverity?: Severity;
	private severityApi = inject(SeverityRestApiService);
	private dialogRef = inject<MatDialogRef<ColourSeverityDialogComponent>>(MatDialogRef);

	constructor() {
		if (this.data.severity) {
			this.oldColourSeverity = this.data.severity;
			this.severityForm.setValue({
				hex: this.oldColourSeverity.hex,
				min: this.oldColourSeverity.min,
				max: this.oldColourSeverity.max,
			});
		}
	}

	saveColour(): void {
		if (this.oldColourSeverity) {
			//in edit mode
			this.updateColour();
		} else {
			this.createColour();
		}
	}

	createColour(): void {
		const severity = this.prepareSeverityEntity();
		if (severity) {
			this.severityApi.postSeverity(this.data.vehicleId, severity).subscribe({
				next: (value) => {
					this.dialogRef.close(true);
				},
				error: (err) => {
					console.error('Error while saving severity', err);
					this.dialogRef.close(false);
				},
			});
		}
	}

	updateColour(): void {
		const severity = this.prepareSeverityEntity();
		severity!.id = this.oldColourSeverity!.id;
		if (severity) {
			this.severityApi.updateSeverity(this.data.vehicleId, severity).subscribe({
				next: (value) => {
					this.dialogRef.close(true);
				},
				error: (err) => {
					console.error('Error while updating severity', err);
					this.dialogRef.close(false);
				},
			});
		}
	}

	private prepareSeverityEntity(): Severity | undefined {
		if (this.severityForm.valid) {
			return {
				hex: this.severityForm.value.hex!,
				min: this.severityForm.value.min ?? undefined,
				max: this.severityForm.value.max ?? undefined,
			};
		}
		return undefined;
	}
}
