import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectLocationFromMapComponent } from './select-location-from-map.component';

xdescribe('SelectLocationFromMapComponent', () => {
	let component: SelectLocationFromMapComponent;
	let fixture: ComponentFixture<SelectLocationFromMapComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [SelectLocationFromMapComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(SelectLocationFromMapComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
