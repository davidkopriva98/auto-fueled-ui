import { CdkTextareaAutosize } from '@angular/cdk/text-field';
import { KeyValuePipe, TitleCasePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, effect, input, numberAttribute } from '@angular/core';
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
import { CommonServiceItemEnum } from '../../helpers/common-service-item.enum';
import { TranslateServiceItemTypePipe } from '../../pipes/translate-service-item-type.pipe';
import { ManageCostComponent } from '../manage-cost.component';

import { AfLoadingOverlayComponent } from '../../../shared/components/af-loading-overlay/af-loading-overlay.component';

@Component({
	selector: 'app-edit-cost',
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
export class EditCostComponent extends ManageCostComponent {
	protected costId = input.required({
		transform: (v) => numberAttribute(v, -1),
	});

	constructor() {
		super();
		this.loading.set(true);

		effect(() => {
			console.debug(`CostId updated to ${this.costId()}`);
			this.getCost();
		});
	}

	protected override saveCost() {
		super.saveCost();
		if (this.costForm.valid) {
			this.saving.set(true);
			this.newCost!.id = this.costId();
			this.costApi.updateCost(this.vehicleId(), this.costId(), this.newCost!).subscribe({
				next: () => {
					console.debug('Successfully updated');
					this.snackbar.open('Strošek uspešno posodobljen', 'OK');
					this.location.back();
				},
				error: (err) => {
					console.error(`Failed to update cost ${this.costId()}`, err);
					this.snackbar.open('Napaka pri posodabljanju stroška!', 'OK');
					this.saving.set(false);
				},
			});
		}
	}

	private getCost(): void {
		this.costApi.getCost(this.vehicleId(), this.costId()).subscribe({
			next: (data) => {
				if (data.status === 204) {
					this.snackbar.open('Strošek ni najden!', 'OK');
					this.location.back();
				} else {
					const cost = data.body!.costEntity;
					this.costForm.setValue({
						costType: this.costTypes().find((costType) => costType.id === cost.costType.id) ?? null,
						location: cost.location ?? null,
						date: new Date(cost.date),
						description: cost.description ?? null,
						latitude: cost.latitude ?? null,
						longitude: cost.longitude ?? null,
						odo: cost.odo ?? null,
						name: cost.name ?? null,
						sumPrice: cost.sumPrice ?? null,
						refundAmount: cost.refundAmount ?? null,
						refundDate: cost.refundDate == undefined ? null : new Date(cost.refundDate),
					});

					this.ignoreSelectionChange = true;
					this.costItems.set(cost.costItems ?? []);
					this.serviceItems = cost.costServiceItems ?? [];
					this.serviceItems.forEach((costServiceItem) => {
						if (
							Object.values(CommonServiceItemEnum).includes(
								costServiceItem.type!.toUpperCase() as CommonServiceItemEnum,
							)
						)
							this.selectedServiceItemNames.select(costServiceItem.name);
					});
					setTimeout(() => (this.ignoreSelectionChange = false), 1000);
				}
				this.loading.set(false);
			},
			error: (err) => {
				console.error('Failed to fetch cost', err);
				this.snackbar.open('Napaka pri pridobivanju stroška!', 'OK');
				this.loading.set(false);
			},
		});
	}
}
