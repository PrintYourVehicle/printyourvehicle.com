import { getAllPrintableModels } from '$lib/data/printable-models';

export function entries() {
	return getAllPrintableModels().map(({ id }) => ({ id }));
}
