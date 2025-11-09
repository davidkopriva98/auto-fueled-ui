import {
	ChangeDetectionStrategy,
	Component,
	DestroyRef,
	EventEmitter,
	inject,
	Input,
	OnInit,
	Output,
	signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatButton } from '@angular/material/button';
import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';
import { BehaviorSubject } from 'rxjs';

import { fadeInOut } from '../../../animations/animations';
import { NominatimGeocode } from '../../entities/NominatimGeocode';
import { getCircleColour } from '../../helpers/circle-colour';

@Component({
	selector: 'app-geocode-select',
	imports: [MatButton, MatButtonToggleGroup, MatButtonToggle],
	templateUrl: './geocode-select.component.html',
	styleUrl: './geocode-select.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	animations: [fadeInOut],
})
export class GeocodeSelectComponent implements OnInit {
	@Input({ required: true }) geoSearchLocations!: BehaviorSubject<NominatimGeocode[]>;
	@Output() selectedLocation = new EventEmitter<NominatimGeocode>();

	protected locations = signal<NominatimGeocode[]>([]);
	protected tempSelectedLocation?: NominatimGeocode;
	protected readonly getCircleColour = getCircleColour;
	private destroy = inject(DestroyRef);

	ngOnInit(): void {
		this.geoSearchLocations.pipe(takeUntilDestroyed(this.destroy)).subscribe((locations) => {
			this.locations.set(locations);
			this.tempSelectedLocation = undefined;
		});
	}
}
