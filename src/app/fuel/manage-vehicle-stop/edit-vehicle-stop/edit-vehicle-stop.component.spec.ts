import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditVehicleStopComponent } from './edit-vehicle-stop.component';

describe('ManageVehicleStopComponent', () => {
	let component: EditVehicleStopComponent;
	let fixture: ComponentFixture<EditVehicleStopComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			declarations: [EditVehicleStopComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(EditVehicleStopComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
