import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ManageCostComponent } from '../manage-cost.component';
import { NavBarComponent } from '../../../components/nav-bar/nav-bar.component';
import { ReactiveFormsModule } from '@angular/forms';
import { MatError, MatFormField, MatHint, MatLabel, MatPrefix, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { NgIf, TitleCasePipe } from '@angular/common';
import { InputDateComponent } from '../../../components/input-date/input-date.component';
import { MatIcon } from '@angular/material/icon';
import { MatFabButton, MatIconAnchor, MatMiniFabButton } from '@angular/material/button';
import { CdkTextareaAutosize } from '@angular/cdk/text-field';
import { MatOption, MatSelect } from '@angular/material/select';
import { LabelManageComponent } from '../../../components/label-manage/label-manage.component';
import { CostItemCardComponent } from '../../components/cost-item-card/cost-item-card.component';
import { Cost } from '../../entities/cost';
import { format } from 'date-fns';

@Component({
	selector: 'app-add-cost',
	standalone: true,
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
	],
	templateUrl: '../manage-cost.component.html',
	styleUrl: '../manage-cost.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddCostComponent extends ManageCostComponent {
	constructor() {
		super();

		this.title = 'Dodaj nov strošek';
	}

	protected override saveCost() {
		super.saveCost();
		if (this.costForm.valid) {
			const newCost: Cost = {
				costItems: this.costItems(),
				costType: this.costForm.value.costType!,
				date: format(this.costForm.value.date!, "yyyy-MM-dd'T'HH:mm:ss.SSSxxx"),
				description: this.costForm.value.description ?? undefined,
				latitude: this.costForm.value.latitude ?? undefined,
				longitude: this.costForm.value.longitude ?? undefined,
				name: this.costForm.value.name!,
				odo: this.costForm.value.odo ?? undefined,
				location: this.costForm.value.location ?? undefined,
				sumPrice: this.costForm.value.sumPrice ?? undefined,
				createdBy: this.user.email!,
				modifiedBy: this.user.email!,
				refundAmount: this.costForm.value.refundAmount ?? undefined,
				refundDate:
					this.costForm.value.refundDate == null
						? undefined
						: format(this.costForm.value.refundDate, "yyyy-MM-dd'T'HH:mm:ss.SSSxxx"),
			};
			newCost.costItems = this.costItems();
			this.costApi.createNewCost(this.vehicleId(), newCost).subscribe({
				next: () => {
					console.debug('Successfully created');
					this.snackbar.open('Strošek uspešno shranjen', 'OK');
					this.location.back();
				},
				error: (err) => {
					console.error('Failed to create new cost', err);
					this.snackbar.open('Napaka pri ustvarjanju novega stroška!', 'OK');
				},
			});
		}
	}
}
