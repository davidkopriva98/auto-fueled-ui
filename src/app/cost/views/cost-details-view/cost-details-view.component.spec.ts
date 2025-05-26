import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CostDetailsViewComponent } from './cost-details-view.component';

describe('CostDetailsComponent', () => {
	let component: CostDetailsViewComponent;
	let fixture: ComponentFixture<CostDetailsViewComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [CostDetailsViewComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(CostDetailsViewComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
