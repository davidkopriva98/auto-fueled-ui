import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehicleAnalyticsComponent } from './vehicle-analytics.component';

describe('VehicleStatsComponent', () => {
	let component: VehicleAnalyticsComponent;
	let fixture: ComponentFixture<VehicleAnalyticsComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			declarations: [VehicleAnalyticsComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(VehicleAnalyticsComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
