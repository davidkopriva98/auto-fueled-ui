import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {
	MAT_DIALOG_DATA,
	MatDialogActions,
	MatDialogClose,
	MatDialogContent,
	MatDialogRef,
	MatDialogTitle,
} from '@angular/material/dialog';
import { MatButton } from '@angular/material/button';

@Component({
	selector: 'app-confirm-dialog',
	standalone: true,
	imports: [MatDialogContent, MatDialogTitle, MatDialogActions, MatButton, MatDialogClose],
	templateUrl: './confirm-dialog.component.html',
	styleUrl: './confirm-dialog.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConfirmDialogComponent {
	public data = inject(MAT_DIALOG_DATA);
	public dialogRef = inject(MatDialogRef<ConfirmDialogComponent>);
}
