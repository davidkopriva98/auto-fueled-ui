import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateEditCostTypeDialogComponent } from './create-edit-cost-type-dialog.component';

xdescribe('ManageCostTypeDialogComponent', () => {
	let component: CreateEditCostTypeDialogComponent;
	let fixture: ComponentFixture<CreateEditCostTypeDialogComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [CreateEditCostTypeDialogComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(CreateEditCostTypeDialogComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
