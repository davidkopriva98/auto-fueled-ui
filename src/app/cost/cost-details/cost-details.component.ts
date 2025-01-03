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
import { MtxLoader } from '@ng-matero/extensions/loader';
import { CostRestApiService } from '../services/cost-rest-api.service';
import { Cost } from '../entities/cost';
import { Location, NgOptimizedImage, TitleCasePipe } from '@angular/common';
import { DateFnsPipe } from '../../pipes/date-fns.pipe';
import { LabelManageComponent } from '../../components/label-manage/label-manage.component';
import { MatIcon } from '@angular/material/icon';
import { CostImageService } from '../services/cost-image.service';
import { CostItemCardComponent } from '../components/cost-item-card/cost-item-card.component';
import { OpenLayersMapComponent } from '../../map/components/open-layers-map/open-layers-map.component';
import { LatLong } from '../../map/entities/lat-lon';
import { collapse, expand } from '../../animations/animations';
import { FileName } from '../../files/entities/file-name';
import { FileCardComponent } from '../../files/components/file-card/file-card.component';
import { FilesRestApiService } from '../../files/files-rest-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FileNamePipe } from '../../files/pipes/file-name.pipe';
import { MatDialog } from '@angular/material/dialog';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ConfirmDialogComponent } from '../../dialogs/confirm-dialog/confirm-dialog.component';
import { UploadFileBottomSheetComponent } from '../../files/bottom-sheet/upload-file-bottom-sheet/upload-file-bottom-sheet.component';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { CostServiceItemCardComponent } from '../components/cost-service-item-card/cost-service-item-card.component';
import { BaseComponent } from '../../helpers/base-component';
import { PageMode } from '../../helpers/page-mode.enum';
import { NavBarPropertiesService } from '../../services/nav-bar-properties.service';

@Component({
    selector: 'app-cost-details',
    imports: [
        MtxLoader,
        DateFnsPipe,
        LabelManageComponent,
        MatIcon,
        NgOptimizedImage,
        TitleCasePipe,
        CostItemCardComponent,
        OpenLayersMapComponent,
        FileCardComponent,
        CostServiceItemCardComponent,
    ],
    templateUrl: './cost-details.component.html',
    styleUrl: './cost-details.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    animations: [collapse, expand],
    providers: [FileNamePipe]
})
export class CostDetailsComponent extends BaseComponent {
	vehicleId = input.required({ transform: (v) => numberAttribute(v, -1) });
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
	protected isSmall = computed(() => this.deviceSize.isSmallScreen());
	private costApi = inject(CostRestApiService);
	private location = inject(Location);
	private filesApi = inject(FilesRestApiService);
	private fileNamePipe = inject(FileNamePipe);
	private snackbar = inject(MatSnackBar);
	private dialog = inject(MatDialog);
	private bottomSheet = inject(MatBottomSheet);
	private navBarProperties = inject(NavBarPropertiesService);

	constructor() {
		super();

		effect(
			() => {
				this.pageProperties.set({
					title: this.title(),
					forceHide: true,
					mode: 'vehicle-details',
					vehicleId: this.vehicleId(),
					costId: this.displayingService() ? undefined : this.costId(),
					serviceId: this.displayingService() ? this.costId() : undefined,
					pageMode: this.displayingService() ? PageMode.SERVICE_DETAILS : PageMode.COST_DETAILS,
				});
			},
			{ allowSignalWrites: true },
		);

		this.navBarProperties.chooseFile.pipe(takeUntilDestroyed()).subscribe(() => this.openAddFile());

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
		const dialogRef = this.dialog.open(ConfirmDialogComponent, {
			data: {
				title: 'Izbriši datoteko',
				description: `Ali res želiš izbrisati datoteko ${this.fileNamePipe.transform(fileName)}?`,
			},
			maxWidth: '95vw',
			disableClose: true,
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
			next: (value) => {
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
		this.costApi.getCost(this.vehicleId()!, this.costId()!).subscribe({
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
