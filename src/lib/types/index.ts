export type Language = 'en' | 'es' | 'fr' | 'ar' | 'ru';

/** Одна строка на нескольких языках: es и ru обязательны, остальные — если есть. */
export interface Line {
	es: string;
	ru: string;
	en?: string;
	fr?: string;
	ar?: string;
}

export interface Section {
	id: string;
	title: string;
	swipeable: boolean;
	content: SectionContent;
}

export type SectionContent =
	| { type: 'parallel'; pairs: Line[] }
	| { type: 'grammar'; explanation: string; pairs: Line[] }
	| { type: 'vocab'; words: Line[] };

export interface Lesson {
	id: string;
	title: string;
	subtitle: string;
	sections: Section[];
	/** Язык, который показывается при открытии урока. По умолчанию es. */
	lang?: Language;
}

export interface Book {
	id: string;
	title: string;
	lessons: Lesson[];
}
