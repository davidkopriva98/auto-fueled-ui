import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CostTypeRowComponent } from './cost-type-row.component';

xdescribe('CostTypeRowComponent', () => {
	let component: CostTypeRowComponent;
	let fixture: ComponentFixture<CostTypeRowComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [CostTypeRowComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(CostTypeRowComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
