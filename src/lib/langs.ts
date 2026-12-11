import type { Language } from '$lib/types';

/** Порядок языков в переключателе. */
export const LANG_ORDER: Language[] = ['es', 'fr', 'ar', 'ru'];

/** Подпись в интерфейсе. */
export const LANG_LABEL: Record<Language, string> = {
	es: 'ES',
	fr: 'FR',
	ar: 'AR',
	ru: 'RU'
};

/** Локаль для озвучки. */
export const LANG_TTS: Record<Language, string> = {
	es: 'es-ES',
	fr: 'fr-FR',
	ar: 'ar-SA',
	ru: 'ru-RU'
};
