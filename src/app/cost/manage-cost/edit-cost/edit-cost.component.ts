import { ChangeDetectionStrategy, Component, effect, input, numberAttribute } from '@angular/core';
import { NavBarComponent } from '../../../components/nav-bar/nav-bar.component';
import { ReactiveFormsModule } from '@angular/forms';
import { MatError, MatFormField, MatHint, MatLabel, MatPrefix, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { KeyValuePipe, NgIf, TitleCasePipe } from '@angular/common';
import { InputDateComponent } from '../../../components/input-date/input-date.component';
import { MatIcon } from '@angular/material/icon';
import { MatFabButton, MatIconAnchor, MatIconButton, MatMiniFabButton } from '@angular/material/button';
import { CdkTextareaAutosize } from '@angular/cdk/text-field';
import { MatOption, MatSelect } from '@angular/material/select';
import { LabelManageComponent } from '../../../components/label-manage/label-manage.component';
import { CostItemCardComponent } from '../../components/cost-item-card/cost-item-card.component';
import { ManageCostComponent } from '../manage-cost.component';
import { RouterLink } from '@angular/router';
import { MatChipListbox, MatChipOption } from '@angular/material/chips';
import { ManageCostServiceItemCardComponent } from '../../components/manage-cost-service-item-card/manage-cost-service-item-card.component';
import { TranslateServiceItemTypePipe } from '../../pipes/translate-service-item-type.pipe';
import { CommonServiceItemEnum } from '../../helpers/common-service-item.enum';
import { PageMode } from '../../../helpers/page-mode.enum';

@Component({
    selector: 'app-edit-cost',
    imports: [
        NavBarComponent,
        ReactiveFormsModule,
        MatError,
        MatFormField,
        MatInput,
        MatLabel,
        NgIf,
        InputDateComponent,
        MatIcon,
        MatIconAnchor,
        MatPrefix,
        MatHint,
        CdkTextareaAutosize,
        MatSelect,
        MatOption,
        LabelManageComponent,
        MatMiniFabButton,
        CostItemCardComponent,
        MatSuffix,
        MatFabButton,
        TitleCasePipe,
        RouterLink,
        MatChipListbox,
        MatChipOption,
        ManageCostServiceItemCardComponent,
        KeyValuePipe,
        TranslateServiceItemTypePipe,
        MatIconButton,
    ],
    templateUrl: '../manage-cost.component.html',
    styleUrl: '../manage-cost.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class EditCostComponent extends ManageCostComponent {
	protected costId = input.required({
		transform: (v) => numberAttribute(v, -1),
	});

	constructor() {
		super();
		this.loading.set(true);

		effect(
			() => {
				this.pageProperties.set({
					title: this.title(),
					forceHide: true,
					mode: 'vehicle-details',
					vehicleId: this.vehicleId(),
					pageMode: PageMode.CREATE_EDIT_COST,
				});
			},
			{ allowSignalWrites: true },
		);

		effect(() => {
			console.debug(`CostId updated to ${this.costId()}`);
			this.getCost();
		});
	}

	protected override saveCost() {
		super.saveCost();
		if (this.costForm.valid) {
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
					const cost = data.body!.costEntity!;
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
						refundDate: cost.refundDate == undefined ? null : new Date(cost.refundDate!),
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
			},
			error: (err) => {
				console.error('Failed to fetch cost', err);
				this.snackbar.open('Napaka pri pridobivanju stroška!', 'OK');
			},
		});
	}
}
