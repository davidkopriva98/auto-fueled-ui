import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageCostTypeDialogComponent } from './manage-cost-type-dialog.component';

xdescribe('ManageCostTypeDialogComponent', () => {
	let component: ManageCostTypeDialogComponent;
	let fixture: ComponentFixture<ManageCostTypeDialogComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [ManageCostTypeDialogComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(ManageCostTypeDialogComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
