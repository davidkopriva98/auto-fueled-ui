import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputLitresComponent } from './input-litres.component';

describe('EnterLitresComponent', () => {
	let component: InputLitresComponent;
	let fixture: ComponentFixture<InputLitresComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			declarations: [InputLitresComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(InputLitresComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
