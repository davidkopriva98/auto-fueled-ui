import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateEditSavedRouteComponent } from './create-edit-saved-route.component';

xdescribe('CreateEditSavedRouteComponent', () => {
	let component: CreateEditSavedRouteComponent;
	let fixture: ComponentFixture<CreateEditSavedRouteComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [CreateEditSavedRouteComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(CreateEditSavedRouteComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
