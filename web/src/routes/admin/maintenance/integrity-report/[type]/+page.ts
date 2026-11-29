import { Route } from '#lib/route.ts';
import { redirect } from '@sveltejs/kit';
import type { PageLoad } from './$types';

// Pixly: maintenance is managed by the platform.
export const load = (() => redirect(307, Route.users())) satisfies PageLoad;
