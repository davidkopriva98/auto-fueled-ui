import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';

@Component({
	selector: 'app-confirm-dialog',
	imports: [MatDialogModule, MatButtonModule],
	template: `
		<h1 mat-dialog-title>Izbrisali boste porabo</h1>
		<div mat-dialog-content>
			Z porabo se bodo izbrisala tudi vsa povezana tankanja. Tega dejanja se ne da preklicati in obnoviti.
		</div>
		<div mat-dialog-actions>
			<button type="button" mat-button mat-dialog-close>Prekliči</button>
			<button type="button" mat-button [mat-dialog-close]="true" color="warn">Izbriši</button>
		</div>
	`,
	styles: [],
})
export class ConfirmDialogComponent {}
