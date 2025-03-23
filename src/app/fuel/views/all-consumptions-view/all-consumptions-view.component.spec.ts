import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllConsumptionsViewComponent } from './all-consumptions-view.component';

describe('VehicleDetailsComponent', () => {
	let component: AllConsumptionsViewComponent;
	let fixture: ComponentFixture<AllConsumptionsViewComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [AllConsumptionsViewComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(AllConsumptionsViewComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
