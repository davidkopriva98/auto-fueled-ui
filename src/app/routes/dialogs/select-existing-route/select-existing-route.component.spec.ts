import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectExistingRouteComponent } from './select-existing-route.component';

xdescribe('SelectExistingRouteComponent', () => {
	let component: SelectExistingRouteComponent;
	let fixture: ComponentFixture<SelectExistingRouteComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [SelectExistingRouteComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(SelectExistingRouteComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
