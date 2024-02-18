import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectLocationMapComponent } from './select-location-map.component';

xdescribe('SelectLocationMapComponent', () => {
	let component: SelectLocationMapComponent;
	let fixture: ComponentFixture<SelectLocationMapComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [SelectLocationMapComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(SelectLocationMapComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
