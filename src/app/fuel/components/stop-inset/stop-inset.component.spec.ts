import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StopInsetComponent } from './stop-inset.component';

describe('StopInsetComponent', () => {
	let component: StopInsetComponent;
	let fixture: ComponentFixture<StopInsetComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [StopInsetComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(StopInsetComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
