import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddConsumptionViewComponent } from './add-consumption-view.component';

describe('ManageVehicleFuelComponent', () => {
	let component: AddConsumptionViewComponent;
	let fixture: ComponentFixture<AddConsumptionViewComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [AddConsumptionViewComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(AddConsumptionViewComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
