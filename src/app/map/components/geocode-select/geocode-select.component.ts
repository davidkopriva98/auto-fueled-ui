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
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { NgOptimizedImage } from '@angular/common';
import { fadeInOut } from '../../../animations/animations';
import { NominatimGeocode } from '../../entities/NominatimGeocode';
import { BehaviorSubject } from 'rxjs';
import { getCircleColour } from '../../helpers/circle-colour';
import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
	selector: 'app-geocode-select',
	standalone: true,
	imports: [MatButton, MatIcon, MatIconButton, NgOptimizedImage, MatButtonToggleGroup, MatButtonToggle],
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
