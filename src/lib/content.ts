import { Capacitor } from '@capacitor/core';
import { base } from '$app/paths';
import type { Book } from '$lib/types';

/**
 * Файл с текстами лежит рядом с приложением на GitHub Pages.
 * На телефоне страница недоступна по относительному адресу, поэтому там нужен полный.
 */
const REMOTE_URL = 'https://pvladimir1989.github.io/lingua-swipe/content.json';
const CACHE_KEY = 'lingua-swipe:content';

function parse(raw: string): Book[] | null {
	try {
		const data: unknown = JSON.parse(raw);
		return Array.isArray(data) && data.length > 0 ? (data as Book[]) : null;
	} catch {
		return null;
	}
}

/** Последняя успешно скачанная версия текстов, если она есть на устройстве. */
export function loadCachedContent(): Book[] | null {
	try {
		const raw = localStorage.getItem(CACHE_KEY);
		return raw ? parse(raw) : null;
	} catch {
		return null;
	}
}

async function download(url: string): Promise<Book[]> {
	const res = await fetch(url, { cache: 'no-cache' });
	if (!res.ok) throw new Error(`HTTP ${res.status}`);
	const data = parse(await res.text());
	if (!data) throw new Error('content.json is empty or malformed');
	try {
		localStorage.setItem(CACHE_KEY, JSON.stringify(data));
	} catch {
		// кэш не обязателен: без него просто не будет офлайн-копии
	}
	return data;
}

/**
 * Свежая версия текстов. В приложении на телефоне при отсутствии сети
 * отдаёт копию, вшитую в сборку.
 */
export async function fetchContent(): Promise<Book[]> {
	const local = `${base}/content.json`;
	if (!Capacitor.isNativePlatform()) return download(local);
	try {
		return await download(REMOTE_URL);
	} catch {
		return download(local);
	}
}
