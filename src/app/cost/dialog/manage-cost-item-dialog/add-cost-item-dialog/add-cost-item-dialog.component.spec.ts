import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddCostItemDialogComponent } from './add-cost-item-dialog.component';

xdescribe('AddCostItemDialogComponent', () => {
	let component: AddCostItemDialogComponent;
	let fixture: ComponentFixture<AddCostItemDialogComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [AddCostItemDialogComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(AddCostItemDialogComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
