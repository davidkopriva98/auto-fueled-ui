import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditKilometresViewComponent } from './edit-kilometres-view.component';

describe('EditKilometresComponent', () => {
	let component: EditKilometresViewComponent;
	let fixture: ComponentFixture<EditKilometresViewComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [EditKilometresViewComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(EditKilometresViewComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
