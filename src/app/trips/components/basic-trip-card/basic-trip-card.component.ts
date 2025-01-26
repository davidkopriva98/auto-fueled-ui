import { ChangeDetectionStrategy, Component, computed, input, numberAttribute, output } from '@angular/core';
import { LocationsComponent } from '../../../fuel/components/locations/locations.component';
import { MatCard } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { MatIconAnchor, MatIconButton } from '@angular/material/button';
import { Trip } from '../../entities/trip';
import { RouterLink } from '@angular/router';

@Component({
	selector: 'app-basic-trip-card',
	imports: [LocationsComponent, MatCard, MatIcon, MatIconAnchor, RouterLink, MatIconButton],
	templateUrl: './basic-trip-card.component.html',
	styleUrl: './basic-trip-card.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BasicTripCardComponent {
	trip = input.required<Trip>();
	vehicleId = input.required({ transform: (v) => numberAttribute(v) });
	tripDistance = computed(
		() => (this.trip().cityDriving ?? 0) + (this.trip().ruralDriving ?? 0) + (this.trip().motorwayDriving ?? 0),
	);
	deleteClicked = output();
}
