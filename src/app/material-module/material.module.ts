import { NgModule } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS, MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MAT_SNACK_BAR_DEFAULT_OPTIONS, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { MatCardModule } from '@angular/material/card';
import { MAT_DATE_LOCALE, MatLineModule, MatRippleModule } from '@angular/material/core';
import { MatListModule } from '@angular/material/list';
import { MAT_BOTTOM_SHEET_DEFAULT_OPTIONS, MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { sl } from 'date-fns/locale';
import { MatDividerModule } from '@angular/material/divider';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatSelectModule } from '@angular/material/select';
import { MAT_DIALOG_DEFAULT_OPTIONS, MatDialogModule } from '@angular/material/dialog';
import { MatRadioModule } from '@angular/material/radio';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatSliderModule } from '@angular/material/slider';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressBarModule } from '@angular/material/progress-bar';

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
		MatAutocompleteModule,
		MatSelectModule,
		MatDialogModule,
		MatRadioModule,
		MatProgressSpinnerModule,
		MatSidenavModule,
		MatSliderModule,
		MatCheckboxModule,
		MatMenuModule,
		MatProgressBarModule,
	],
	providers: [
		{
			provide: MAT_DATE_LOCALE,
			useValue: sl,
		},
		{ provide: MAT_FORM_FIELD_DEFAULT_OPTIONS, useValue: { appearance: 'fill' } },
		{
			provide: MAT_BOTTOM_SHEET_DEFAULT_OPTIONS,
			useValue: { restoreFocus: false, autoFocus: false },
		},
		{ provide: MAT_SNACK_BAR_DEFAULT_OPTIONS, useValue: { duration: 4000 } },
		{ provide: MAT_DIALOG_DEFAULT_OPTIONS, useValue: { restoreFocus: false } },
	],
})
export class MaterialModule {}
