import { ChangeDetectionStrategy, Component, Input, Output } from '@angular/core';
import { Tyre } from '../../entities/tyre';
import { TyreTypeFriendlyNamePipe } from '../../pipes/tyre-type-friendly-name.pipe';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { KeyValuePipe, NgForOf, NgIf, UpperCasePipe } from '@angular/common';
import { TyreIconComponent } from '../tyre-icon/tyre-icon.component';
import { MatDividerModule } from '@angular/material/divider';
import { MatCardModule } from '@angular/material/card';
import { SplitPipe } from '../../pipes/split.pipe';
import { TyreLocationFriendlyNamePipe } from '../../pipes/tyre-location-friendly-name.pipe';
import { TyreRestApiService } from '../../services/tyre-rest-api.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';

@Component({
    selector: 'app-tyre-card',
    templateUrl: './tyre-card.component.html',
    styleUrls: ['./tyre-card.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        MatCardModule,
        MatDividerModule,
        TyreIconComponent,
        NgIf,
        MatButtonModule,
        RouterLink,
        MatIconModule,
        TyreTypeFriendlyNamePipe,
        SplitPipe,
        KeyValuePipe,
        TyreLocationFriendlyNamePipe,
        NgForOf,
        MatSnackBarModule,
        UpperCasePipe,
    ]
})
export class TyreCardComponent {
	@Input({ required: true }) tyre!: Tyre;
	@Output() fetchData = new BehaviorSubject<boolean>(false);

	constructor(private tyreApi: TyreRestApiService, private snackbar: MatSnackBar) {}

	retireTyre(): void {
		this.tyre.retired = !this.tyre.retired;
		this.tyreApi.updateTyre(this.tyre.vehicleId!, this.tyre.id!, this.tyre).subscribe({
			next: () => {
				this.snackbar.open('Pnevmatika posodobljena');
				this.fetchData.next(true);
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
