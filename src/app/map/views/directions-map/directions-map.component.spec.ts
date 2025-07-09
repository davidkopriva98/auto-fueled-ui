import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DirectionsMapComponent } from './directions-map.component';

xdescribe('DirectionsMapComponent', () => {
	let component: DirectionsMapComponent;
	let fixture: ComponentFixture<DirectionsMapComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [DirectionsMapComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(DirectionsMapComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
