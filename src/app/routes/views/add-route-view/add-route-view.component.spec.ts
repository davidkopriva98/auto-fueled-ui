import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddRouteViewComponent } from './add-route-view.component';

xdescribe('ManageRouteViewComponent', () => {
	let component: AddRouteViewComponent;
	let fixture: ComponentFixture<AddRouteViewComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [AddRouteViewComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(AddRouteViewComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
