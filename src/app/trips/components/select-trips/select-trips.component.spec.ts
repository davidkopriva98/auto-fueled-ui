import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectTripsComponent } from './select-trips.component';

xdescribe('SelectTripsComponent', () => {
	let component: SelectTripsComponent;
	let fixture: ComponentFixture<SelectTripsComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [SelectTripsComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(SelectTripsComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
