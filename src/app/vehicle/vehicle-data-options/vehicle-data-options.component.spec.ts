import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehicleDataOptionsComponent } from './vehicle-data-options.component';

describe('VehicleDataOptionsComponent', () => {
	let component: VehicleDataOptionsComponent;
	let fixture: ComponentFixture<VehicleDataOptionsComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [VehicleDataOptionsComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(VehicleDataOptionsComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
