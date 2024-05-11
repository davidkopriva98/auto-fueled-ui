import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UploadFileBottomSheetComponent } from './upload-file-bottom-sheet.component';

xdescribe('UploadFileDialogComponent', () => {
	let component: UploadFileBottomSheetComponent;
	let fixture: ComponentFixture<UploadFileBottomSheetComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [UploadFileBottomSheetComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(UploadFileBottomSheetComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
