import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CostTypesViewComponent } from './cost-types-view.component';

xdescribe('AllCostTypesComponent', () => {
	let component: CostTypesViewComponent;
	let fixture: ComponentFixture<CostTypesViewComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [CostTypesViewComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(CostTypesViewComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
