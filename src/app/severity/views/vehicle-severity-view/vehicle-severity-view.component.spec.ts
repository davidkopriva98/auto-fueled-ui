import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehicleSeverityViewComponent } from './vehicle-severity-view.component';

describe('VehicleSeverityComponent', () => {
	let component: VehicleSeverityViewComponent;
	let fixture: ComponentFixture<VehicleSeverityViewComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [VehicleSeverityViewComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(VehicleSeverityViewComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
