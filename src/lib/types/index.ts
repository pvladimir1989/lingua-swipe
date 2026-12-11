export type Language = 'es' | 'fr' | 'ar' | 'ru';

/** Одна строка на нескольких языках: es и ru обязательны, остальные — если есть. */
export interface Line {
	es: string;
	ru: string;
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
}

export interface Book {
	id: string;
	title: string;
	lessons: Lesson[];
}
