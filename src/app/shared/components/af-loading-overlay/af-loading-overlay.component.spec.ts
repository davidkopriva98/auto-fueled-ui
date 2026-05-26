import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AfLoadingOverlayComponent } from './af-loading-overlay.component';

describe.skip('AfLoadingOverlayComponent', () => {
	let component: AfLoadingOverlayComponent;
	let fixture: ComponentFixture<AfLoadingOverlayComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [AfLoadingOverlayComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(AfLoadingOverlayComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
