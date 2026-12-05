import { getAllCars } from '$lib/data/cars';

export function entries() {
	return getAllCars().map((car) => ({ id: car.id }));
}
