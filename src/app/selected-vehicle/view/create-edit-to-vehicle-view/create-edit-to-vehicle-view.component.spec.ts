import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateEditToVehicleViewComponent } from './create-edit-to-vehicle-view.component';

xdescribe('CreateEditToVehicleViewComponent', () => {
	let component: CreateEditToVehicleViewComponent;
	let fixture: ComponentFixture<CreateEditToVehicleViewComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [CreateEditToVehicleViewComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(CreateEditToVehicleViewComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
