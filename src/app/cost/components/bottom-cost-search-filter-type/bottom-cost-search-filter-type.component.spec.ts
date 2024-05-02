import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BottomCostSearchFilterTypeComponent } from './bottom-cost-search-filter-type.component';

xdescribe('BottomCostSearchFilterTypeComponent', () => {
	let component: BottomCostSearchFilterTypeComponent;
	let fixture: ComponentFixture<BottomCostSearchFilterTypeComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [BottomCostSearchFilterTypeComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(BottomCostSearchFilterTypeComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
