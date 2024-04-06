import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CostItemCardComponent } from './cost-item-card.component';

xdescribe('CostItemCardComponent', () => {
	let component: CostItemCardComponent;
	let fixture: ComponentFixture<CostItemCardComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [CostItemCardComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(CostItemCardComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
