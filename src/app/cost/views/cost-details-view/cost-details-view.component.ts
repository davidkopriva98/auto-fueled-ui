import { Location, TitleCasePipe } from '@angular/common';
import {
	ChangeDetectionStrategy,
	Component,
	computed,
	effect,
	inject,
	input,
	numberAttribute,
	Signal,
	signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { MatAnchor, MatButton, MatIconAnchor, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RouterLink } from '@angular/router';

import { collapse, expand } from '../../../animations/animations';
import { ConfirmDialogComponent } from '../../../dialogs/confirm-dialog/confirm-dialog.component';
import { UploadFileBottomSheetComponent } from '../../../files/bottom-sheet/upload-file-bottom-sheet/upload-file-bottom-sheet.component';
import { FileCardComponent } from '../../../files/components/file-card/file-card.component';
import { FileName } from '../../../files/entities/file-name';
import { FilesRestApiService } from '../../../files/files-rest-api.service';
import { FileNamePipe } from '../../../files/pipes/file-name.pipe';
import { BaseComponent } from '../../../helpers/base-component';
import { OpenLayersMapComponent } from '../../../map/components/open-layers-map/open-layers-map.component';
import { LatLong } from '../../../map/entities/lat-lon';
import { DateFnsPipe } from '../../../pipes/date-fns.pipe';
import { SelectedVehicleService } from '../../../selected-vehicle/services/selected-vehicle.service';
import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { AfLabelValueComponent } from '../../../shared/components/af-label-value/af-label-value.component';
import { AfTitleComponent } from '../../../shared/components/af-title/af-title.component';
import { AfDialogService } from '../../../shared/services/af-dialog.service';
import { CostItemCardComponent } from '../../components/cost-item-card/cost-item-card.component';
import { CostServiceItemCardComponent } from '../../components/cost-service-item-card/cost-service-item-card.component';
import { Cost } from '../../entities/cost';
import { CostImageService } from '../../services/cost-image.service';
import { CostRestApiService } from '../../services/cost-rest-api.service';

@Component({
	selector: 'app-cost-details-view',
	imports: [
		DateFnsPipe,
		MatIcon,
		TitleCasePipe,
		CostItemCardComponent,
		OpenLayersMapComponent,
		FileCardComponent,
		CostServiceItemCardComponent,
		AfGridComponent,
		MatAnchor,
		RouterLink,
		MatIconButton,
		AfCardComponent,
		AfLabelValueComponent,
		AfTitleComponent,
		MatIconAnchor,
		MatButton,
		MatProgressSpinner,
	],
	templateUrl: './cost-details-view.component.html',
	styleUrl: './cost-details-view.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	animations: [collapse, expand],
	providers: [FileNamePipe],
	host: { class: 'selected-vehicle-page' },
})
export class CostDetailsViewComponent extends BaseComponent {
	vehicleId = input.required({ transform: (v) => numberAttribute(v, -1) });
	protected selectedVehicleService = inject(SelectedVehicleService);
	costId = input.required({ transform: (v) => numberAttribute(v, -1) });
	subTitle = input.required<string>();
	displayingService = input.required<boolean>();

	cost = signal<Cost | undefined>(undefined);
	costFiles = signal<FileName[]>([]);
	loading = signal(true);

	protected strings = computed(() => {
		if (this.displayingService()) {
			return {
				paragraph1: 'Datum in čas servisa',
				paragraph2: 'Podrobnosti servisa',
				paragraph3: 'Servisirani deli',
				paragraph4: 'Postavke računa',
			};
		} else {
			return {
				paragraph1: 'Datum in čas stroška',
				paragraph2: 'Podrobnosti stroška',
				paragraph3: 'Servisirani deli',
				paragraph4: 'Postavke stroška',
			};
		}
	});

	protected costImage = inject(CostImageService);
	protected mapPoint: Signal<LatLong | undefined> = computed(() => {
		if (this.cost() && this.cost()?.latitude && this.cost()?.longitude) {
			return { latitude: this.cost()?.latitude, longitude: this.cost()?.longitude };
		} else {
			return undefined;
		}
	});
	protected showMap = signal(false);
	private costApi = inject(CostRestApiService);
	private location = inject(Location);
	private filesApi = inject(FilesRestApiService);
	private fileNamePipe = inject(FileNamePipe);
	private snackbar = inject(MatSnackBar);
	private afDialog = inject(AfDialogService);
	private bottomSheet = inject(MatBottomSheet);

	constructor() {
		super('medium', 'large');

		effect(() => {
			this.getCostItem();
		});
	}

	protected openAddFile(): void {
		const botSheet = this.bottomSheet.open(UploadFileBottomSheetComponent, {
			panelClass: 'curved-sheet',
			data: { type: 'cost', id: this.costId() },
		});
		botSheet.afterDismissed().subscribe((result) => {
			if (result === 'true') {
				this.getCostItem();
			}
		});
	}

	protected confirmDeleteFile(fileName: string): void {
		const dialogRef = this.afDialog.openDialog(ConfirmDialogComponent, {
			data: {
				title: 'Izbriši datoteko',
				description: `Ali res želiš izbrisati datoteko ${this.fileNamePipe.transform(fileName)}?`,
			},
		});
		dialogRef
			.afterClosed()
			.pipe(takeUntilDestroyed(this.destroy))
			.subscribe((result) => {
				if (result == 'true') {
					this.deleteFile(fileName);
				}
			});
	}

	private deleteFile(fileName: string): void {
		this.filesApi.deleteFile(fileName).subscribe({
			next: () => {
				this.costFiles.update((oldValues) => oldValues.slice().filter((file) => file.name !== fileName));
				this.snackbar.open(`Datoteka ${this.fileNamePipe.transform(fileName)} izbrisana`, 'OK');
			},
			error: (err) => {
				this.snackbar.open('Napaka pri brisanju', 'OK');
				console.error(`Error while deleting file ${fileName}`, err);
			},
		});
	}

	private getCostItem(): void {
		this.costApi.getCost(this.vehicleId(), this.costId()).subscribe({
			next: (value) => {
				if (value.status !== 204) {
					this.cost.set(value.body?.costEntity ?? undefined);
					this.costFiles.set(value.body?.costFiles ?? []);
				}
			},
			error: (err) => {
				console.error('Failed to fetch cost.', err);
				this.location.back();
			},
		});
	}
}
