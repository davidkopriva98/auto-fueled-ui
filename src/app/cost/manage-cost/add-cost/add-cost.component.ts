import { ChangeDetectionStrategy, Component, effect } from '@angular/core';
import { ManageCostComponent } from '../manage-cost.component';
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
import { RouterLink } from '@angular/router';
import { MatChipListbox, MatChipOption } from '@angular/material/chips';
import { ManageCostServiceItemCardComponent } from '../../components/manage-cost-service-item-card/manage-cost-service-item-card.component';
import { TranslateServiceItemTypePipe } from '../../pipes/translate-service-item-type.pipe';
import { PageMode } from '../../../helpers/page-mode.enum';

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
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddCostComponent extends ManageCostComponent {
	constructor() {
		super();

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
	}

	protected override saveCost() {
		super.saveCost();
		if (this.costForm.valid) {
			this.costApi.createNewCost(this.vehicleId(), this.newCost!).subscribe({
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
