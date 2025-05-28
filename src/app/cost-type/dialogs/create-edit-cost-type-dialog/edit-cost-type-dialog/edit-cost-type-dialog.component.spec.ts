import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditCostTypeDialogComponent } from './edit-cost-type-dialog.component';

xdescribe('EditCostTypeDialogComponent', () => {
	let component: EditCostTypeDialogComponent;
	let fixture: ComponentFixture<EditCostTypeDialogComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [EditCostTypeDialogComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(EditCostTypeDialogComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
