import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllConsumptionComponent } from './all-consumption.component';

describe('VehicleDetailsComponent', () => {
	let component: AllConsumptionComponent;
	let fixture: ComponentFixture<AllConsumptionComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			declarations: [AllConsumptionComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(AllConsumptionComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
