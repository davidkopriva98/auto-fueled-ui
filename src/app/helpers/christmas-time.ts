export const isChristmasTime = () => {
	const currentDate = new Date();
	const fromRange = new Date(currentDate.getFullYear(), 11, 15);
	const toRange = new Date(currentDate.getFullYear(), 0, 15);

	return currentDate > fromRange || currentDate <= toRange;
};
