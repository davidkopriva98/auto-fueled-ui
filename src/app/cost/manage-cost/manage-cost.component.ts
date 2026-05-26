import { SelectionModel } from '@angular/cdk/collections';
import { CdkTextareaAutosize } from '@angular/cdk/text-field';
import { KeyValuePipe, Location, TitleCasePipe } from '@angular/common';
import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import {
	ChangeDetectionStrategy,
	Component,
	computed,
	effect,
	EventEmitter,
	inject,
	input,
	numberAttribute,
	signal,
	untracked,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFabButton, MatIconButton, MatMiniFabButton } from '@angular/material/button';
import { MatChipListbox, MatChipOption } from '@angular/material/chips';
import { MatError, MatFormField, MatHint, MatLabel, MatPrefix, MatSuffix } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatOption, MatSelect } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { format } from 'date-fns';

import { collapse, expand, fadeInExpand, fadeOutCollapse } from '../../animations/animations';
import { ITEMS_ANIMATION } from '../../animations/list-items.animation';
import { InputDateComponent } from '../../components/input-date/input-date.component';
import { CostType } from '../../cost-type/entities/cost-type';
import { BaseComponent } from '../../helpers/base-component';
import { smallerDialogMinWidth, smallerDialogWidth } from '../../helpers/dialog-dimensions';
import { SelectLocationFromMapComponent } from '../../map/dialogs/select-location-from-map/select-location-from-map.component';
import { LatLong } from '../../map/entities/lat-lon';
import { UserService } from '../../services/user.service';
import { AfCardComponent } from '../../shared/components/af-card/af-card.component';
import { AfGridComponent } from '../../shared/components/af-grid/af-grid.component';
import { AfTitleComponent } from '../../shared/components/af-title/af-title.component';
import { DesiredDialogWidth } from '../../shared/enums/desired-dialog-width';
import { AfDialogService } from '../../shared/services/af-dialog.service';
import { AfNavbarService } from '../../shared/services/af-navbar.service';
import { Gap } from '../../shared/types/gap.type';
import { costListAnimation } from '../animations/cost-list.animation';
import { CostItemCardComponent } from '../components/cost-item-card/cost-item-card.component';
import { ManageCostServiceItemCardComponent } from '../components/manage-cost-service-item-card/manage-cost-service-item-card.component';
import { AddCostItemDialogComponent } from '../dialog/manage-cost-item-dialog/add-cost-item-dialog/add-cost-item-dialog.component';
import { EditCostItemDialogComponent } from '../dialog/manage-cost-item-dialog/edit-cost-item-dialog/edit-cost-item-dialog.component';
import { Cost } from '../entities/cost';
import { CostForm } from '../entities/cost-form';
import { CostItem } from '../entities/cost-item';
import { CostServiceItem } from '../entities/cost-service-item';
import { CommonServiceItemEnum } from '../helpers/common-service-item.enum';
import { TranslateServiceItemTypePipe } from '../pipes/translate-service-item-type.pipe';
import { CostRestApiService } from '../services/cost-rest-api.service';

import { AfLoadingOverlayComponent } from '../../shared/components/af-loading-overlay/af-loading-overlay.component';

@Component({
	selector: 'app-manage-cost',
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
	templateUrl: './manage-cost.component.html',
	styleUrl: './manage-cost.component.scss',
	host: { class: 'selected-vehicle-page', '[class.selected-vehicle-page--flex]': 'loading()' },
	changeDetection: ChangeDetectionStrategy.OnPush,
	animations: [fadeInExpand(300), fadeOutCollapse(300), ITEMS_ANIMATION, costListAnimation(), expand, collapse],
})
export class ManageCostComponent extends BaseComponent {
	costForm!: FormGroup<CostForm>;
	showDetailInputs = signal(false);
	showRefundInputs = signal(false);
	costItems = signal<CostItem[]>([]);
	readonly innerCardPadding = computed<Gap>(() => (this.deviceSize.isHandset() ? 'small' : 'medium'));
	protected vehicleId = input.required({
		transform: (v) => numberAttribute(v, -1),
	});
	protected onlyServices = input<boolean>(false);
	strings = computed(() => {
		if (this.onlyServices()) {
			return {
				paragraph1: 'Podatki o servisu',
				nameLabel: 'Ime servisa',
				namePlaceholder: 'Prvi redni servis',
				paragraph2: 'Datum in čas servisa',
				paragraph3: 'Zamenjanje stvari',
				paragraph4: 'Vrsta in cena',
			};
		} else {
			return {
				paragraph1: 'Podatki o strošku',
				nameLabel: 'Ime stroška',
				namePlaceholder: 'Vinjeta',
				paragraph2: 'Datum in čas stroška',
				paragraph3: 'N/A',
				paragraph4: 'Vrsta in cena',
			};
		}
	});
	protected loading = signal(false);
	protected saving = signal(false);
	protected location = inject(Location);
	protected costApi = inject(CostRestApiService);
	protected userService = inject(UserService);
	protected snackbar = inject(MatSnackBar);
	protected newCost?: Cost;
	protected costTypesResponse = input.required<HttpResponse<CostType[]> | HttpErrorResponse>();
	protected costTypes = computed(() => {
		if (this.costTypesResponse() instanceof HttpResponse) {
			return (this.costTypesResponse() as HttpResponse<CostType[]>).body ?? [];
		} else {
			return [];
		}
	});
	protected ignoreSelectionChange = false;
	protected selectedServiceItemNames = new SelectionModel<string>(true);
	protected serviceItems: CostServiceItem[] = [];
	protected updatedServiceItems: CostServiceItem[] = [];
	protected readonly CommonServiceItemEnum = CommonServiceItemEnum;
	protected getAllServiceItems = new EventEmitter();
	private afDialog = inject(AfDialogService);
	private afNavbar = inject(AfNavbarService);

	constructor() {
		super('medium', 'large');

		effect(() => {
			untracked(() => this.afNavbar.disableSaveButton).set(this.loading());
		});

		this.costForm = new FormGroup<CostForm>({
			costType: new FormControl(null, { nonNullable: true, validators: Validators.required }),
			date: new FormControl(new Date(), { nonNullable: true, validators: [Validators.required] }),
			description: new FormControl(null, { validators: Validators.maxLength(255) }),
			odo: new FormControl(null),
			latitude: new FormControl(null),
			location: new FormControl(null, { validators: Validators.maxLength(255) }),
			longitude: new FormControl(null),
			name: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.maxLength(255)] }),
			sumPrice: new FormControl({ value: null, disabled: false }),
			refundDate: new FormControl<Date | null>(null),
			refundAmount: new FormControl<number | null>(null),
		});

		effect(() => {
			if (this.onlyServices()) {
				untracked(() => this.costForm.controls.costType.setValue(this.costTypes().find((value) => value.id === 7)!));
				this.costForm.controls.costType.disable();
			} else {
				this.costForm.controls.costType.enable();
			}
		});

		this.afNavbar.saveButtonClicked.pipe(takeUntilDestroyed()).subscribe(() => this.saveCost());

		this.selectedServiceItemNames.changed.pipe(takeUntilDestroyed()).subscribe((change) => {
			if (!this.ignoreSelectionChange) {
				change.added.forEach((value) => this.serviceItems.push({ type: value, name: '', quantity: 1 }));
				change.removed.forEach(
					(value) => (this.serviceItems = this.serviceItems.filter((value1) => value1.type !== value)),
				);
			}
		});
	}

	openMapDialog(): void {
		this.afDialog
			.openDialog(SelectLocationFromMapComponent, undefined, DesiredDialogWidth.MAP)
			.afterClosed()
			.pipe(takeUntilDestroyed(this.destroy))
			.subscribe((result?: LatLong) => {
				if (result !== undefined) {
					this.costForm.controls.latitude.setValue(result.latitude!);
					this.costForm.controls.longitude.setValue(result.longitude!);
				}
			});
	}

	protected deleteCostItem(index: number): void {
		this.costItems.update((items) => {
			items.splice(index, 1);
			return [...items];
		});
		this.calculateSum();
	}

	protected deleteCostServiceItem(index: number): void {
		const item = this.serviceItems[index];
		if (this.selectedServiceItemNames.isSelected(item.type ?? '')) {
			this.selectedServiceItemNames.deselect(item.type!);
		} else {
			this.serviceItems.splice(index, 1);
		}
	}

	protected addEmptyServiceItem(): void {
		this.serviceItems.splice(0, 0, { type: undefined, name: '', quantity: 1 });
	}

	protected addCostItem(): void {
		this.afDialog
			.openDialog(AddCostItemDialogComponent, { width: smallerDialogWidth, minWidth: smallerDialogMinWidth })
			.afterClosed()
			.subscribe((value: CostItem | undefined) => {
				if (value != undefined) {
					this.costItems.update((items) => [...items, value]);
					this.calculateSum();
				}
			});
	}

	protected editCostItem(costItem: CostItem, index: number): void {
		this.afDialog
			.openDialog(EditCostItemDialogComponent, {
				data: costItem,
				width: smallerDialogWidth,
				minWidth: smallerDialogMinWidth,
			})
			.afterClosed()
			.subscribe((value: CostItem | undefined) => {
				if (value != undefined) {
					this.costItems.update((items) => {
						const updated = items.slice();
						updated.splice(index, 1, value);
						return updated;
					});
					this.calculateSum();
				}
			});
	}

	protected updateServiceItems(item: CostServiceItem): void {
		this.updatedServiceItems.push(item);
	}

	protected saveCost(): void {
		this.costForm.markAllAsTouched();
		this.updatedServiceItems = [];
		this.getAllServiceItems.emit();
		if (this.costForm.valid) {
			this.newCost = {
				costItems: this.costItems(),
				costType: this.costForm.controls.costType.value!,
				date: format(this.costForm.value.date!, "yyyy-MM-dd'T'HH:mm:ss.SSSxxx"),
				description: this.costForm.value.description ?? undefined,
				latitude: this.costForm.value.latitude ?? undefined,
				longitude: this.costForm.value.longitude ?? undefined,
				name: this.costForm.value.name!,
				odo: this.costForm.value.odo ?? undefined,
				location: this.costForm.value.location ?? undefined,
				sumPrice: this.costForm.value.sumPrice ?? undefined,
				createdBy: this.userService.user!.email,
				modifiedBy: this.userService.user!.email,
				refundAmount: this.costForm.value.refundAmount ?? undefined,
				refundDate:
					this.costForm.value.refundDate == null
						? undefined
						: format(this.costForm.value.refundDate, "yyyy-MM-dd'T'HH:mm:ss.SSSxxx"),
			};
			this.newCost.costItems = this.costItems();
			this.newCost.costServiceItems = this.updatedServiceItems;
		} else {
			this.newCost = undefined;
		}
	}

	private calculateSum(): void {
		const newSum = this.costItems()
			.map((costItem) => costItem.sumPrice ?? 0)
			.reduce((previousValue, currentValue) => previousValue + currentValue);
		this.costForm.controls.sumPrice.setValue(newSum === 0 ? null : newSum);
	}
}
