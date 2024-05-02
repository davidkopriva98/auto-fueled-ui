import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageCostItemDialogComponent } from './manage-cost-item-dialog.component';

xdescribe('ManageCostItemDialogComponent', () => {
	let component: ManageCostItemDialogComponent;
	let fixture: ComponentFixture<ManageCostItemDialogComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [ManageCostItemDialogComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(ManageCostItemDialogComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
