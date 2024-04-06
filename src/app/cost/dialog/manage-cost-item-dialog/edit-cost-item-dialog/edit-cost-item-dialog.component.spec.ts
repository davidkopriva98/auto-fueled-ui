import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditCostItemDialogComponent } from './edit-cost-item-dialog.component';

xdescribe('EditCostItemDialogComponent', () => {
	let component: EditCostItemDialogComponent;
	let fixture: ComponentFixture<EditCostItemDialogComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [EditCostItemDialogComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(EditCostItemDialogComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
