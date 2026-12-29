import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CountryStat } from '../../entities/country-stat';
import { AfEuropeMapChartComponent } from './af-europe-map-chart.component';

describe('AfEuropeMapChartComponent', () => {
	let component: AfEuropeMapChartComponent;
	let fixture: ComponentFixture<AfEuropeMapChartComponent>;

	const sampleCountries: CountryStat[] = [
		{ countryCode: 'AT', stopCount: 5, totalLitres: 200 },
		{ countryCode: 'SI', stopCount: 20, totalLitres: 850 },
	];

	const minimalGeoJson = {
		type: 'FeatureCollection',
		features: [
			{
				type: 'Feature',
				properties: { iso2: 'SI', name: 'Slovenia' },
				geometry: {
					type: 'Polygon',
					coordinates: [
						[
							[13.4, 45.4],
							[16.6, 45.4],
							[16.6, 46.9],
							[13.4, 46.9],
							[13.4, 45.4],
						],
					],
				},
			},
			{
				type: 'Feature',
				properties: { iso2: 'AT', name: 'Austria' },
				geometry: {
					type: 'Polygon',
					coordinates: [
						[
							[9.5, 46.4],
							[17.2, 46.4],
							[17.2, 49.0],
							[9.5, 49.0],
							[9.5, 46.4],
						],
					],
				},
			},
		],
	};

	beforeEach(async () => {
		vi.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(JSON.stringify(minimalGeoJson), {
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			}),
		);

		await TestBed.configureTestingModule({
			imports: [AfEuropeMapChartComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(AfEuropeMapChartComponent);
		component = fixture.componentInstance;
		fixture.componentRef.setInput('countries', sampleCountries);
		fixture.detectChanges();
	});

	afterEach(() => {
		vi.restoreAllMocks();
	});

	it('should create and render country summary and rows ranked descending by stopCount', () => {
		expect(component).toBeTruthy();

		const summary = fixture.nativeElement.querySelector('.country-summary') as HTMLElement;
		expect(summary.textContent?.trim()).toBe('2 držav');

		const rows = fixture.nativeElement.querySelectorAll('.country-row') as NodeListOf<HTMLElement>;
		expect(rows.length).toBe(2);
		expect(rows[0].textContent).toContain('Slovenija');
		expect(rows[0].textContent).toContain('20×');
		expect(rows[1].textContent).toContain('Avstrija');
		expect(rows[1].textContent).toContain('5×');
	});

	it('should resolve Slovenian country names and fall back to the code for unknown values', () => {
		expect(component.getCountryName('SI')).toBe('Slovenija');
		expect(component.getCountryName('XX')).toBe('XX');
	});

	it('should map zero and maximum stop counts to the expected green ramp colors', () => {
		expect(component.colorForCount(0)).toBe('#e3e7e0');
		expect(component.colorForCount(20)).toBe('rgb(0, 110, 29)');
	});
});
