import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LabelManageComponent } from './label-manage.component';

describe('LabelManageComponent', () => {
	let component: LabelManageComponent;
	let fixture: ComponentFixture<LabelManageComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [LabelManageComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(LabelManageComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
