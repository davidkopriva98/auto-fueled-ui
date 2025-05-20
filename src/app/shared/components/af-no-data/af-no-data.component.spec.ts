import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AfNoDataComponent } from './af-no-data.component';

xdescribe('AfNoDataComponent', () => {
	let component: AfNoDataComponent;
	let fixture: ComponentFixture<AfNoDataComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [AfNoDataComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(AfNoDataComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
