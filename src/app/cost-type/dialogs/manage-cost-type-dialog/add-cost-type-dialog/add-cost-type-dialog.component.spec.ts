import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddCostTypeDialogComponent } from './add-cost-type-dialog.component';

xdescribe('AddCostTypeDialogComponent', () => {
	let component: AddCostTypeDialogComponent;
	let fixture: ComponentFixture<AddCostTypeDialogComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [AddCostTypeDialogComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(AddCostTypeDialogComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
