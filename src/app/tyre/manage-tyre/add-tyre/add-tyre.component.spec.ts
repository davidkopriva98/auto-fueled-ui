import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddTyreComponent } from './add-tyre.component';

describe('CreateTyreComponent', () => {
	let component: AddTyreComponent;
	let fixture: ComponentFixture<AddTyreComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			declarations: [AddTyreComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(AddTyreComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
