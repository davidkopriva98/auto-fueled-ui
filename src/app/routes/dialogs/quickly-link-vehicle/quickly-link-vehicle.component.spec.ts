import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuicklyLinkVehicleComponent } from './quickly-link-vehicle.component';

xdescribe('QuicklyLinkVehicleComponent', () => {
	let component: QuicklyLinkVehicleComponent;
	let fixture: ComponentFixture<QuicklyLinkVehicleComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [QuicklyLinkVehicleComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(QuicklyLinkVehicleComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
