export const isChristmasTime = () => {
	const currentDate = new Date();
	const startRange = new Date(currentDate.getFullYear(), 11, 15);
	const endRange = new Date(currentDate.getFullYear() + 1, 0, 15);

	return currentDate > startRange && currentDate < endRange;
};
