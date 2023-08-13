import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

@Component({
	selector: 'app-confirm-dialog',
	standalone: true,
	imports: [CommonModule, MatDialogModule, MatButtonModule],
	template: `
		<h1 mat-dialog-title>Izbrisali boste porabo</h1>
		<div mat-dialog-content>
			Z porabo se bodo izbrisala tudi vsa povezana tankanja. Tega dejanja se ne da preklicati in obnoviti.
		</div>
		<div mat-dialog-actions>
			<button mat-button mat-dialog-close>Prekliči</button>
			<button mat-button [mat-dialog-close]="true" color="warn">Izbriši</button>
		</div>
	`,
	styles: [],
})
export class ConfirmDialogComponent {}
