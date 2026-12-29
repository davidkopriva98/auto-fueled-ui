import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AfDoughnutChartComponent, DoughnutSegment } from './af-doughnut-chart.component';

describe('AfDoughnutChartComponent', () => {
	let component: AfDoughnutChartComponent;
	let fixture: ComponentFixture<AfDoughnutChartComponent>;

	const sampleSegments: DoughnutSegment[] = [
		{ label: 'Petrol', value: 40, color: '#026e00', meta: '40× (50 %)' },
		{ label: 'MOL', value: 40, color: '#1d6fa5', meta: '40× (50 %)' },
	];

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [AfDoughnutChartComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(AfDoughnutChartComponent);
		component = fixture.componentInstance;
		fixture.componentRef.setInput('segments', sampleSegments);
		fixture.detectChanges();
	});

	it('should create and render legend rows', () => {
		expect(component).toBeTruthy();
		const rows = fixture.nativeElement.querySelectorAll('.legend-row') as NodeListOf<HTMLElement>;
		expect(rows.length).toBe(2);
		expect(rows[0].textContent).toContain('Petrol');
		expect(rows[0].textContent).toContain('40× (50 %)');
		expect(rows[1].textContent).toContain('MOL');
	});

	it('should hide center text when both centerValue and centerLabel are empty', () => {
		expect(fixture.nativeElement.querySelector('.center-text')).toBeNull();
	});

	it('should render centerValue and centerLabel when provided', () => {
		fixture.componentRef.setInput('centerValue', 80);
		fixture.componentRef.setInput('centerLabel', 'postankov');
		fixture.detectChanges();

		const centerValue = fixture.nativeElement.querySelector('.center-value') as HTMLElement;
		const centerLabel = fixture.nativeElement.querySelector('.center-label') as HTMLElement;
		expect(centerValue.textContent?.trim()).toBe('80');
		expect(centerLabel.textContent?.trim()).toBe('postankov');
	});

	it('should apply large modifier classes when size is large', () => {
		fixture.componentRef.setInput('size', 'large');
		fixture.componentRef.setInput('centerValue', '100 €');
		fixture.detectChanges();

		expect(fixture.nativeElement.querySelector('.doughnut-layout--large')).not.toBeNull();
		expect(fixture.nativeElement.querySelector('.canvas-wrap--large')).not.toBeNull();
		expect(fixture.nativeElement.querySelector('.center-value--large')).not.toBeNull();
	});
});
