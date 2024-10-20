import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { SavedRoutesApiService } from '../../services/saved-routes-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SavedRoute } from '../../entities/saved-route';
import {
	MatDialogActions,
	MatDialogClose,
	MatDialogContent,
	MatDialogRef,
	MatDialogTitle,
} from '@angular/material/dialog';
import { MtxLoader } from '@ng-matero/extensions/loader';
import { SavedRouteCardComponent } from '../../components/saved-route-card/saved-route-card.component';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatFormField, MatLabel, MatPrefix, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatIcon } from '@angular/material/icon';

@Component({
	selector: 'app-select-saved-routes-dialog',
	standalone: true,
	imports: [
		MatDialogTitle,
		MatDialogContent,
		MtxLoader,
		SavedRouteCardComponent,
		MatDialogActions,
		MatButton,
		MatFormField,
		MatLabel,
		MatInput,
		MatPrefix,
		MatSuffix,
		MatIconButton,
		MatIcon,
		MatDialogClose,
	],
	templateUrl: './select-saved-routes-dialog.component.html',
	styleUrl: './select-saved-routes-dialog.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectSavedRoutesDialogComponent {
	loading = signal(true);
	savedRoutes = signal<SavedRoute[]>([]);

	sumCity = 0;
	sumRural = 0;
	sumMotorway = 0;
	selectedSavedRoutes = new Map<number, number>();
	private savedRouteApi = inject(SavedRoutesApiService);
	private snackBar = inject(MatSnackBar);
	private dialog = inject<MatDialogRef<SelectSavedRoutesDialogComponent>>(MatDialogRef);

	constructor() {
		this.getAllSavedRoutes();
	}

	addSavedRoute(valueAsNumber: number, savedRoute: SavedRoute) {
		const prev = this.selectedSavedRoutes.get(savedRoute.id!) ?? 0;

		this.selectedSavedRoutes.set(savedRoute.id!, valueAsNumber);
		if (valueAsNumber > prev) {
			this.sumCity += (savedRoute.cityDriving ?? 0) * (valueAsNumber - prev);
			this.sumRural += (savedRoute.ruralDriving ?? 0) * (valueAsNumber - prev);
			this.sumMotorway += (savedRoute.motorwayDriving ?? 0) * (valueAsNumber - prev);
		} else {
			this.sumCity -= (savedRoute.cityDriving ?? 0) * (prev - valueAsNumber);
			this.sumRural -= (savedRoute.ruralDriving ?? 0) * (prev - valueAsNumber);
			this.sumMotorway -= (savedRoute.motorwayDriving ?? 0) * (prev - valueAsNumber);
			if (valueAsNumber === 0) {
				this.selectedSavedRoutes.delete(savedRoute.id!);
			}
		}
	}

	useSelectedSavedRoutes() {
		let description = '';
		[...this.selectedSavedRoutes.keys()].forEach((key) => {
			description += this.savedRoutes().find((savedRoute) => savedRoute.id === key)!.name + ' ';
		});
		description = description.trim();
		const data: SavedRoute = {
			name: description,
			cityDriving: this.sumCity,
			ruralDriving: this.sumRural,
			motorwayDriving: this.sumMotorway,
		};
		this.dialog.close(data);
	}

	private getAllSavedRoutes(): void {
		this.savedRouteApi.getAllSavedRoutes().subscribe({
			next: (savedRoutes) => {
				this.loading.set(false);
				this.savedRoutes.set(savedRoutes.body ?? []);
			},
			error: (error) => {
				this.loading.set(false);
				console.error(error);
				this.snackBar.open('Napaka pri pridobivanju podatkov.', 'OK');
				this.dialog.close(undefined);
			},
		});
	}
}
