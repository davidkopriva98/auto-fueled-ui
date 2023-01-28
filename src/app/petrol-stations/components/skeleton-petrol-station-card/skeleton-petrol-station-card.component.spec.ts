import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SkeletonPetrolStationCardComponent } from './skeleton-petrol-station-card.component';

describe('SkeletonVehicleCardComponent', () => {
	let component: SkeletonPetrolStationCardComponent;
	let fixture: ComponentFixture<SkeletonPetrolStationCardComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			declarations: [SkeletonPetrolStationCardComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(SkeletonPetrolStationCardComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
