import { NgModule } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { MatCardModule } from '@angular/material/card';
import { MAT_DATE_LOCALE, MatLineModule, MatRippleModule } from '@angular/material/core';
import { MatListModule } from '@angular/material/list';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { sl } from 'date-fns/locale';
import { MatDividerModule } from '@angular/material/divider';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatButtonToggleModule } from '@angular/material/button-toggle';

@NgModule({
	exports: [
		MatToolbarModule,
		MatTabsModule,
		MatButtonModule,
		MatIconModule,
		MatFormFieldModule,
		MatInputModule,
		MatSnackBarModule,
		MatCardModule,
		MatRippleModule,
		MatListModule,
		MatBottomSheetModule,
		MatLineModule,
		MatDividerModule,
		MatSlideToggleModule,
		MatButtonToggleModule,
	],
	providers: [
		{
			provide: MAT_DATE_LOCALE,
			useValue: sl,
		},
	],
})
export class MaterialModule {}
