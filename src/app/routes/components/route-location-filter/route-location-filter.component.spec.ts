import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RouteLocationFilterComponent } from './route-location-filter.component';

xdescribe('RouteLocationFilterComponent', () => {
	let component: RouteLocationFilterComponent;
	let fixture: ComponentFixture<RouteLocationFilterComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [RouteLocationFilterComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(RouteLocationFilterComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
