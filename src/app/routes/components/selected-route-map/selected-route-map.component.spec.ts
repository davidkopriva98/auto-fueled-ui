import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectedRouteMapComponent } from './selected-route-map.component';

xdescribe('SelectedRouteMapComponent', () => {
	let component: SelectedRouteMapComponent;
	let fixture: ComponentFixture<SelectedRouteMapComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [SelectedRouteMapComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(SelectedRouteMapComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
