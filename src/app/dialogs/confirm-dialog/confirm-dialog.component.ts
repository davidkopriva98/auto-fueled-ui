import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import {
	MAT_DIALOG_DATA,
	MatDialogActions,
	MatDialogClose,
	MatDialogContent,
	MatDialogRef,
	MatDialogTitle,
} from '@angular/material/dialog';

@Component({
	selector: 'app-confirm-dialog',
	imports: [MatDialogContent, MatDialogTitle, MatDialogActions, MatButton, MatDialogClose],
	templateUrl: './confirm-dialog.component.html',
	styleUrl: './confirm-dialog.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConfirmDialogComponent {
	public data = inject<{ title: string; description: string }>(MAT_DIALOG_DATA);
	public dialogRef = inject(MatDialogRef<ConfirmDialogComponent>);
}
