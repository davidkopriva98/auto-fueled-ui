import { TitleCasePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatOption } from '@angular/material/autocomplete';
import { MAT_BOTTOM_SHEET_DATA } from '@angular/material/bottom-sheet';
import { MatIconButton } from '@angular/material/button';
import { MatFormField, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';
import { MatSelect } from '@angular/material/select';

import { CostType } from '../../../cost-type/entities/cost-type';
import { CostTypeRestApiService } from '../../../cost-type/services/cost-type-rest-api.service';
import { AllCostsFiltersService } from '../../services/all-costs-filters.service';

@Component({
	selector: 'app-bottom-cost-search-filter-type',
	imports: [
		MatFormField,
		MatLabel,
		MatOption,
		MatSelect,
		TitleCasePipe,
		FormsModule,
		MatInput,
		MatIconButton,
		MatIcon,
		MatSuffix,
	],
	templateUrl: './bottom-cost-search-filter-type.component.html',
	styleUrl: './bottom-cost-search-filter-type.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BottomCostSearchFilterTypeComponent {
	protected searchOrFilter = signal<string>('');
	protected costTypes = signal<CostType[]>([]);
	protected allCostsFilters = inject(AllCostsFiltersService);
	private mode = inject<string>(MAT_BOTTOM_SHEET_DATA);
	private costTypeApi = inject(CostTypeRestApiService);

	constructor() {
		this.searchOrFilter.set(this.mode);
		if (this.mode === 'filter') {
			this.getAllCostTypes();
		}
	}

	private getAllCostTypes(): void {
		this.costTypeApi.getAllCostTypes().subscribe({
			next: (data) => {
				this.costTypes.set(data.body ?? []);
			},
		});
	}
}
