import { Location, NgOptimizedImage, NgTemplateOutlet } from '@angular/common';
import { HttpErrorResponse, httpResource } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { MatFabButton, MatMiniFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';

import { AfNavbarComponent } from '../../../components/af-navbar/af-navbar.component';
import { BaseComponent } from '../../../helpers/base-component';
import { smallerDialogMinWidth, smallerDialogWidth } from '../../../helpers/dialog-dimensions';
import { skeletonFadeOut } from '../../../shared/animations/skeleton.animations';
import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { AfNoDataComponent } from '../../../shared/components/af-no-data/af-no-data.component';
import { AfSkeletonGridCardsComponent } from '../../../shared/components/skeletons/af-skeleton-grid-cards/af-skeleton-grid-cards.component';
import { isTwinkleLightsActive } from '../../../shared/holiday/holiday-season';
import { AfDialogService } from '../../../shared/services/af-dialog.service';
import { CostTypeRowComponent } from '../../components/cost-type-row/cost-type-row.component';
import { CreateCostTypeDialogComponent } from '../../dialogs/create-edit-cost-type-dialog/create-cost-type-dialog/create-cost-type-dialog.component';
import { EditCostTypeDialogComponent } from '../../dialogs/create-edit-cost-type-dialog/edit-cost-type-dialog/edit-cost-type-dialog.component';
import { CostType } from '../../entities/cost-type';
import { CostTypeRestApiService } from '../../services/cost-type-rest-api.service';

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
		NgOptimizedImage,
		NgTemplateOutlet,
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
	private readonly costTypesResource = httpResource<CostType[]>(() => this.costTypeApi.getAllCostTypesUrl);
	readonly costTypes = computed(() => {
		if (this.costTypesResource.hasValue() && this.costTypesResource.statusCode() === 200) {
			return this.costTypesResource.value() ?? [];
		}
		return [];
	});
	readonly isLoading = this.costTypesResource.isLoading;
	protected readonly isChristmasTime = isTwinkleLightsActive;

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
				this.snackbar.open('Tip stroška uspešno izbrisan.', 'OK');
				this.costTypesResource.reload();
			},
			error: (err: HttpErrorResponse) => {
				this.snackbar.open(`Napaka pri brisanju tipa stroška (${err.status})`, 'OK');
				console.error('Error while deleting cost type', err);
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
