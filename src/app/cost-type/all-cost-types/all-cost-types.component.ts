import { ChangeDetectionStrategy, Component, effect, inject, input, signal } from '@angular/core';
import { ITEMS_ANIMATION, LIST_ANIMATION } from '../../animations/list-items.animation';
import { CostType } from '../entities/cost-type';
import { HttpResponse } from '@angular/common/http';
import { MatFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { CostTypeRowComponent } from '../components/cost-type-row/cost-type-row.component';
import { RouterLink } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { AddCostTypeDialogComponent } from '../dialogs/manage-cost-type-dialog/add-cost-type-dialog/add-cost-type-dialog.component';
import { CostTypeRestApiService } from '../services/cost-type-rest-api.service';
import { MtxLoader } from '@ng-matero/extensions/loader';
import { EditCostTypeDialogComponent } from '../dialogs/manage-cost-type-dialog/edit-cost-type-dialog/edit-cost-type-dialog.component';
import { smallerDialogMinWidth, smallerDialogWidth } from '../../helpers/dialog-dimensions';
import { BaseComponent } from '../../helpers/base-component';
import { PageMode } from '../../helpers/page-mode.enum';

@Component({
	selector: 'app-all-cost-types',
	standalone: true,
	imports: [MatFabButton, MatIcon, NavBarComponent, CostTypeRowComponent, RouterLink, MtxLoader],
	templateUrl: './all-cost-types.component.html',
	styleUrl: './all-cost-types.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	animations: [ITEMS_ANIMATION, LIST_ANIMATION(150)],
})
export class AllCostTypesComponent extends BaseComponent {
	costTypesResponse = input.required<HttpResponse<CostType[]>>();
	costTypes = signal<CostType[]>([]);
	loading = signal<boolean>(true);

	private matDialog = inject(MatDialog);
	private costTypeApi = inject(CostTypeRestApiService);

	constructor() {
		super();

		effect(
			() => {
				this.costTypes.set(this.costTypesResponse().body ?? []);
				setTimeout(() => this.loading.set(false), 300);
			},
			{ allowSignalWrites: true },
		);

		effect(
			() => {
				this.pageProperties.set({
					title: this.title(),
					forceHide: false,
					vehicleId: -1,
					mode: 'all-vehicles',
					pageMode: PageMode.ALL_COST_TYPES,
				});
			},
			{ allowSignalWrites: true },
		);
	}

	deleteCostType(id: number, index: number): void {
		this.costTypeApi.deleteCostType(id).subscribe({
			next: () => {
				console.log('Cost type deleted.');
				this.costTypes.update((old) => {
					const updated = old.slice();
					updated.splice(index, 1);
					return updated;
				});
			},
		});
	}

	editCostType(costType: CostType, index: number): void {
		this.matDialog
			.open(EditCostTypeDialogComponent, {
				data: costType,
				minWidth: smallerDialogMinWidth,
				width: smallerDialogWidth,
			})
			.afterClosed()
			.subscribe((rsp: undefined | CostType) => {
				if (rsp !== undefined) {
					this.costTypes.update((types) => {
						const updated = types.slice();
						updated.splice(index, 1, rsp);
						return updated;
					});
				}
			});
	}

	protected addCostType(): void {
		this.matDialog
			.open(AddCostTypeDialogComponent, {
				minWidth: smallerDialogMinWidth,
				width: smallerDialogWidth,
			})
			.afterClosed()
			.subscribe((rsp: undefined | CostType) => {
				if (rsp !== undefined) {
					this.costTypes.update((types) => [...types, rsp]);
				}
			});
	}
}
