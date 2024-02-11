import {
	AfterViewInit,
	ChangeDetectionStrategy,
	Component,
	DestroyRef,
	ElementRef,
	inject,
	Input,
	OnDestroy,
	OnInit,
	signal,
	ViewChild,
} from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputDrivingLocationComponent } from '../../fuel/components/input-driving-location/input-driving-location.component';
import { LabelManageComponent } from '../../components/label-manage/label-manage.component';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { TripForm } from '../../fuel/entities/trip-form';
import { atLeastOneValidator } from '../../fuel/helpers/validators';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UserService } from '../../services/user.service';
import { Trip } from '../../fuel/entities/trip';
import { fromEvent } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { RouteToDrivingLocationsService } from '../../map/services/route-to-driving-locations.service';

@Component({
	selector: 'app-create-edit-trip',
	standalone: true,
	imports: [
		CommonModule,
		FormsModule,
		InputDrivingLocationComponent,
		LabelManageComponent,
		MatButtonModule,
		MatFormFieldModule,
		MatIconModule,
		MatInputModule,
		MtxLoaderModule,
		NavBarComponent,
		ReactiveFormsModule,
		RouterLink,
	],
	templateUrl: './create-edit-trip.component.html',
	styleUrls: ['./create-edit-trip.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CreateEditTripComponent implements OnInit, AfterViewInit, OnDestroy {
	@Input({ required: true }) vehicleId!: number;
	@ViewChild('tripDistanceElement') tripDistanceInput!: ElementRef;

	sliderHasErrors = false;
	title = 'Ustvari vožnjo';
	tripDistance?: number;
	savingInProgress = signal<boolean>(false);
	typing = signal<boolean>(false);
	disableMap = signal<boolean>(false);
	tripForm: FormGroup<TripForm> = new FormGroup<TripForm>(
		{
			cityDriving: new FormControl(null),
			ruralDriving: new FormControl(null),
			motorwayDriving: new FormControl(null),
			description: new FormControl(null, { validators: [Validators.required] }),
		},
		{ validators: [atLeastOneValidator] },
	);

	protected snackbar = inject(MatSnackBar);
	protected user = inject(UserService);
	protected location = inject(Location);
	protected entityToSend?: Trip;
	private destroy = inject(DestroyRef);
	private routeToDrivingLocations = inject(RouteToDrivingLocationsService);

	ngOnInit(): void {
		this.vehicleId = +this.vehicleId;
		if (!this.vehicleId) {
			this.snackbar.open('Napaka - manjka številka vozila', 'OK');
			this.location.back();
		}
		if (
			this.routeToDrivingLocations.citySum > 0 ||
			this.routeToDrivingLocations.motorwaySum > 0 ||
			this.routeToDrivingLocations.ruralSum > 0
		) {
			this.disableMap.set(true);
			this.tripForm.controls.cityDriving.setValue(Math.round(this.routeToDrivingLocations.citySum / 1000));
			this.tripForm.controls.ruralDriving.setValue(Math.round(this.routeToDrivingLocations.ruralSum / 1000));
			this.tripForm.controls.motorwayDriving.setValue(Math.round(this.routeToDrivingLocations.motorwaySum / 1000));
			this.tripDistance = Math.round(
				(this.routeToDrivingLocations.citySum +
					this.routeToDrivingLocations.motorwaySum +
					this.routeToDrivingLocations.ruralSum) /
					1000,
			);
			this.routeToDrivingLocations.reset();
		}
	}

	ngOnDestroy(): void {
		this.routeToDrivingLocations.reset();
	}

	ngAfterViewInit(): void {
		fromEvent(this.tripDistanceInput.nativeElement as Element, 'input')
			.pipe(takeUntilDestroyed(this.destroy))
			.subscribe(() => {
				this.typing.set(true);
				setTimeout(() => {
					this.typing.set(false);
				}, 750);
			});
	}

	save(): void {
		if (this.tripForm.invalid) {
			this.tripForm.markAllAsTouched();
			this.entityToSend = undefined;
		} else {
			this.savingInProgress.set(true);
			this.entityToSend = this.createTripEntity();
		}
	}

	protected createTripEntity(): Trip {
		return {
			cityDriving: this.tripForm.value.cityDriving ?? 0,
			motorwayDriving: this.tripForm.value.motorwayDriving ?? 0,
			ruralDriving: this.tripForm.value.ruralDriving ?? 0,
			description: this.tripForm.value.description!,
			createdBy: this.user.email!,
			modifiedBy: this.user.email!,
			vehicleId: this.vehicleId!,
		};
	}
}
