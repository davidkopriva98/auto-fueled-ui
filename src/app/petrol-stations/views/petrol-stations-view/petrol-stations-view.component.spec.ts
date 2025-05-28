import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PetrolStationsViewComponent } from './petrol-stations-view.component';

describe('AllPetrolStationsComponent', () => {
	let component: PetrolStationsViewComponent;
	let fixture: ComponentFixture<PetrolStationsViewComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [PetrolStationsViewComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(PetrolStationsViewComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
