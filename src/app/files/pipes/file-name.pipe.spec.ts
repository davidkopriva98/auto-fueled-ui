import { FileNamePipe } from './file-name.pipe';

xdescribe('FileNamePipe', () => {
	it('create an instance', () => {
		const pipe = new FileNamePipe();
		expect(pipe).toBeTruthy();
	});
});
