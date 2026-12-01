'use server';

import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';

export async function toggleThemeAction() {
    const store = await cookies();
    const next = store.get('theme')?.value === 'dark' ? 'light' : 'dark';
  store.set('theme', next, { path: '/', maxAge: 60 * 60 * 24 * 365 });
    revalidatePath('/', 'layout');
}