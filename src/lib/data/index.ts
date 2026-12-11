import type { Book } from '$lib/types';
import { sections as s58 } from './leccion-58';
import { sections as s59 } from './leccion-59';
import { sections as m01 } from './mis-01';
import { babyLessons } from './mis-baby';

export const books: Book[] = [
	{
		id: 'self-study',
		title: 'Самоучитель',
		lessons: [
			{
				id: '58',
				title: 'Leccion 58',
				subtitle: 'Порядок слов · Место местоимений',
				sections: s58
			},
			{
				id: '59',
				title: 'Leccion 59',
				subtitle: 'Предлоги a, de, en, para · Числительные 100+',
				sections: s59
			}
		]
	},
	{
		id: 'my',
		title: 'Мои тексты',
		lessons: [
			{
				id: 'mis-01',
				title: 'Урок 1',
				subtitle: 'La carta',
				sections: m01
			},
			...babyLessons
		]
	}
];
