import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { CostType } from '../../entities/cost-type';
import { MatFabButton, MatMiniFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { CostTypeRowComponent } from '../../components/cost-type-row/cost-type-row.component';
import { CostTypeRestApiService } from '../../services/cost-type-rest-api.service';
import { smallerDialogMinWidth, smallerDialogWidth } from '../../../helpers/dialog-dimensions';
import { BaseComponent } from '../../../helpers/base-component';
import { rxResource } from '@angular/core/rxjs-interop';
import { AfNavbarComponent } from '../../../shared/components/af-navbar/af-navbar.component';
import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { HttpErrorResponse } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Location } from '@angular/common';
import { EditCostTypeDialogComponent } from '../../dialogs/create-edit-cost-type-dialog/edit-cost-type-dialog/edit-cost-type-dialog.component';
import { CreateCostTypeDialogComponent } from '../../dialogs/create-edit-cost-type-dialog/create-cost-type-dialog/create-cost-type-dialog.component';
import { AfSkeletonGridCardsComponent } from '../../../shared/components/skeletons/af-skeleton-grid-cards/af-skeleton-grid-cards.component';
import { skeletonFadeOut } from '../../../shared/animations/skeleton.animations';
import { AfNoDataComponent } from '../../../shared/components/af-no-data/af-no-data.component';
import { AfDialogService } from '../../../shared/services/af-dialog.service';

@Component({
	selector: 'app-cost-types-view',
	imports: [
		MatFabButton,
		MatIcon,
		CostTypeRowComponent,
		AfNavbarComponent,
		AfCardComponent,
		AfGridComponent,
		AfSkeletonGridCardsComponent,
		AfNoDataComponent,
		MatMiniFabButton,
	],
	templateUrl: './cost-types-view.component.html',
	styleUrl: './cost-types-view.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	animations: [skeletonFadeOut],
	host: { class: 'page-column' },
})
export class CostTypesViewComponent extends BaseComponent {
	readonly gridColumns = computed(() => (this.deviceSize.isHandset() ? '1fr' : 'repeat(4, 1fr)'));
	private afDialog = inject(AfDialogService);
	private snackbar = inject(MatSnackBar);
	private location = inject(Location);
	private costTypeApi = inject(CostTypeRestApiService);
	private readonly costTypesResource = rxResource({
		loader: () => this.costTypeApi.getAllCostTypes(),
	});
	readonly costTypes = computed(() => {
		if (this.costTypesResource.hasValue() && this.costTypesResource.value()!.status === 200) {
			return this.costTypesResource.value()!.body ?? [];
		}
		return [];
	});
	readonly isLoading = this.costTypesResource.isLoading;

	constructor() {
		super();

		effect(() => {
			if (this.costTypesResource.error()) {
				const error = this.costTypesResource.error() as HttpErrorResponse;
				console.error('Error while fetching petrol stations', error);
				this.snackbar.open(`Napaka (${error.status}) med pridobivanjem vrst stroškov.`, 'OK');
				this.location.back();
			}
		});
	}

	protected deleteCostType(id: number): void {
		this.costTypeApi.deleteCostType(id).subscribe({
			next: () => {
				console.log('Cost type deleted.');
				this.costTypesResource.reload();
			},
		});
	}

	protected editCostType(costType: CostType): void {
		this.afDialog
			.openDialog(EditCostTypeDialogComponent, {
				data: costType,
				minWidth: smallerDialogMinWidth,
				width: smallerDialogWidth,
			})
			.afterClosed()
			.subscribe((rsp) => {
				if (rsp) {
					this.costTypesResource.reload();
				}
			});
	}

	protected addCostType(): void {
		this.afDialog
			.openDialog(CreateCostTypeDialogComponent, {
				minWidth: smallerDialogMinWidth,
				width: smallerDialogWidth,
			})
			.afterClosed()
			.subscribe((rsp) => {
				if (rsp) {
					this.costTypesResource.reload();
				}
			});
	}
}
