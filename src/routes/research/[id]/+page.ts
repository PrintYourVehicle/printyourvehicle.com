import { error } from '@sveltejs/kit';
import type { Component } from 'svelte';
import type { PageLoad } from './$types';
import { getResearchEntry } from '$lib/data/research';

const articles = import.meta.glob<{ default: Component }>('/src/lib/research/*.svelte');

export const load: PageLoad = async ({ params }) => {
	const entry = getResearchEntry(params.id);
	const article = articles[`/src/lib/research/${params.id}.svelte`];
	if (!entry || !article) error(404, 'Research entry not found');

	return { entry, Article: (await article()).default };
};
