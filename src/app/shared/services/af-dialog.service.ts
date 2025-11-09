import { inject, Injectable, Type } from '@angular/core';
import { MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';

import { DesiredDialogWidth } from '../enums/desired-dialog-width';

@Injectable({
	providedIn: 'root',
})
export class AfDialogService {
	private matDialog = inject(MatDialog);

	openDialog<T>(component: Type<T>, data?: MatDialogConfig, width = DesiredDialogWidth.DEFAULT): MatDialogRef<T> {
		const dialogRef = this.matDialog.open(component, data);
		if (width !== DesiredDialogWidth.DEFAULT) {
			switch (width) {
				case DesiredDialogWidth.EIGHTY:
					dialogRef.addPanelClass('af-dialog-panel--80');
					break;
				case DesiredDialogWidth.NINETY_FIVE:
					dialogRef.addPanelClass('af-dialog-panel--95');
					break;
				case DesiredDialogWidth.HUNDRED:
					dialogRef.addPanelClass('af-dialog-panel--100');
					break;
				case DesiredDialogWidth.MAP:
					dialogRef.addPanelClass('af-dialog-panel--map');
					break;
			}
		}
		return dialogRef;
	}
}
