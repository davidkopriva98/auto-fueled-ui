import { CdkTextareaAutosize } from '@angular/cdk/text-field';
import { KeyValuePipe, TitleCasePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFabButton, MatIconButton, MatMiniFabButton } from '@angular/material/button';
import { MatChipListbox, MatChipOption } from '@angular/material/chips';
import { MatError, MatFormField, MatHint, MatLabel, MatPrefix, MatSuffix } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatOption, MatSelect } from '@angular/material/select';

import { InputDateComponent } from '../../../components/input-date/input-date.component';
import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { AfTitleComponent } from '../../../shared/components/af-title/af-title.component';
import { CostItemCardComponent } from '../../components/cost-item-card/cost-item-card.component';
import { ManageCostServiceItemCardComponent } from '../../components/manage-cost-service-item-card/manage-cost-service-item-card.component';
import { TranslateServiceItemTypePipe } from '../../pipes/translate-service-item-type.pipe';
import { ManageCostComponent } from '../manage-cost.component';

import { AfLoadingOverlayComponent } from '../../../shared/components/af-loading-overlay/af-loading-overlay.component';

@Component({
	selector: 'app-add-cost',
	imports: [
		ReactiveFormsModule,
		MatError,
		MatFormField,
		MatInput,
		MatLabel,
		InputDateComponent,
		MatIcon,
		MatPrefix,
		MatHint,
		CdkTextareaAutosize,
		MatSelect,
		MatOption,
		MatMiniFabButton,
		CostItemCardComponent,
		MatSuffix,
		MatFabButton,
		TitleCasePipe,
		MatChipListbox,
		MatChipOption,
		ManageCostServiceItemCardComponent,
		KeyValuePipe,
		TranslateServiceItemTypePipe,
		MatIconButton,
		AfGridComponent,
		MatProgressSpinner,
		AfCardComponent,
		AfTitleComponent,
		AfLoadingOverlayComponent,
	],
	templateUrl: '../manage-cost.component.html',
	styleUrl: '../manage-cost.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddCostComponent extends ManageCostComponent {
	constructor() {
		super();
	}

	protected override saveCost() {
		super.saveCost();
		if (this.costForm.valid) {
			this.saving.set(true);
			this.costApi.createNewCost(this.vehicleId(), this.newCost!).subscribe({
				next: () => {
					console.debug('Successfully created');
					this.snackbar.open('Strošek uspešno shranjen', 'OK');
					this.location.back();
				},
				error: (err) => {
					console.error('Failed to create new cost', err);
					this.snackbar.open('Napaka pri ustvarjanju novega stroška!', 'OK');
					this.saving.set(false);
				},
			});
		}
	}
}
