export function getCircleColour(index: number): [string, string] {
	const colours: [string, string][] = [
		['#FFADAD', '#d28f8f'],
		['#faff5d', '#cdd24c'],
		['#bcff9b', '#8fc276'],
		['#ffc6ff', '#c99dc9'],
		['#4956ff', '#343db7'],
		['#FAC9B8', '#cea699'],
		['#AC8AFA', '#7d64b4'],
		['#67B0F0', '#4a81b0'],
		['#AB6A6E', '#7e4e51'],
		['#31a2ac', '#23757c'],
	];
	return colours[index % 10];
}
