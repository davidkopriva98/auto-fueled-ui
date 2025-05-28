import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TripsViewComponent } from './trips-view.component';

xdescribe('AllSavedRoutesComponent', () => {
	let component: TripsViewComponent;
	let fixture: ComponentFixture<TripsViewComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [TripsViewComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(TripsViewComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
