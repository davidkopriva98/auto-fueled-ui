import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditDrivingDataViewComponent } from './edit-driving-data-view.component';

describe('EditDrivingDataComponent', () => {
	let component: EditDrivingDataViewComponent;
	let fixture: ComponentFixture<EditDrivingDataViewComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [EditDrivingDataViewComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(EditDrivingDataViewComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
