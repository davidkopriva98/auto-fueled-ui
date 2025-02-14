import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateCostTypeDialogComponent } from './create-cost-type-dialog.component';

xdescribe('AddCostTypeDialogComponent', () => {
	let component: CreateCostTypeDialogComponent;
	let fixture: ComponentFixture<CreateCostTypeDialogComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [CreateCostTypeDialogComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(CreateCostTypeDialogComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
