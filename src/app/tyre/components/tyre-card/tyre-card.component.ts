import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { RouterLink } from '@angular/router';

import { SelectedVehicleService } from '../../../selected-vehicle/services/selected-vehicle.service';
import { AfCardWithDotComponent } from '../../../shared/components/af-card-with-dot/af-card-with-dot.component';
import { AfLabelValueComponent } from '../../../shared/components/af-label-value/af-label-value.component';
import { AfMarginPaddingPropertiesDirective } from '../../../shared/directives/af-margin-padding-properties.directive';
import { Tyre } from '../../entities/tyre';
import { TyreLocationFriendlyNamePipe } from '../../pipes/tyre-location-friendly-name.pipe';
import { TyreTypeFriendlyNamePipe } from '../../pipes/tyre-type-friendly-name.pipe';
import { TyreRestApiService } from '../../services/tyre-rest-api.service';
import { TyreIconComponent } from '../tyre-icon/tyre-icon.component';

@Component({
	selector: 'app-tyre-card',
	templateUrl: './tyre-card.component.html',
	styleUrls: ['./tyre-card.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		MatCardModule,
		MatDividerModule,
		TyreIconComponent,
		MatButtonModule,
		RouterLink,
		MatIconModule,
		TyreTypeFriendlyNamePipe,
		TyreLocationFriendlyNamePipe,
		MatSnackBarModule,
		AfCardWithDotComponent,
		AfLabelValueComponent,
	],
})
export class TyreCardComponent extends AfMarginPaddingPropertiesDirective {
	readonly tyre = input.required<Tyre>();
	readonly odd = input.required<boolean>();
	readonly circlePosition = input<'left' | 'right' | undefined>(undefined);

	readonly fetchData = output<boolean>();

	private tyreApi = inject(TyreRestApiService);
	private snackbar = inject(MatSnackBar);
	protected selectedVehicleService = inject(SelectedVehicleService);

	retireTyre(): void {
		this.tyreApi.updateTyre(this.tyre().vehicleId!, this.tyre().id!, this.tyre()).subscribe({
			next: () => {
				this.snackbar.open('Pnevmatika posodobljena');
				this.fetchData.emit(true);
			},
			error: (err: HttpErrorResponse) => {
				this.snackbar.open(`Napaka ${err.status} pri posodabljanju pnevmatike.`, 'OK');
				console.error(err);
			},
		});
	}

	deleteTyre(): void {
		//todo
	}
}
