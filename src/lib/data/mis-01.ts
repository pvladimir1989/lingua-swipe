import type { Section } from '$lib/types';

// Пример-заполнитель. Заменить на собственный материал.
export const sections: Section[] = [
	{
		id: 'text',
		title: 'Текст: La carta',
		swipeable: true,
		content: {
			type: 'parallel',
			pairs: [
				{ es: 'Hace un año encontré una carta vieja en el cajón de mi abuela.', ru: 'Год назад я нашёл старое письмо в ящике бабушки.' },
				{ es: 'La carta estaba escrita en una lengua que yo no conocía.', ru: 'Письмо было написано на языке, которого я не знал.' },
				{ es: 'Mi abuela me dijo que la había recibido de un amigo lejano.', ru: 'Бабушка сказала, что получила его от далёкого друга.' },
				{ es: 'Él vivía al otro lado del mar y soñaba con conocer nuestra tierra.', ru: 'Он жил по ту сторону моря и мечтал увидеть нашу землю.' },
				{ es: 'En la carta describía su ciudad: las calles pequeñas, el río, el mercado por la mañana.', ru: 'В письме он описывал свой город: узкие улицы, реку, утренний рынок.' },
				{ es: 'Nunca vino. Pero su carta sigue viva.', ru: 'Он так и не приехал. Но его письмо живёт.' },
				{ es: 'Y ahora, cuando la leo, siento que hablo con él.', ru: 'И теперь, когда я его читаю, я чувствую, что говорю с ним.' }
			]
		}
	},
	{
		id: 'grammar',
		title: 'Грамматика',
		swipeable: false,
		content: {
			type: 'grammar',
			explanation: 'Hace un año + глагол в прошедшем = «год назад я …».\nImperfecto описывает фон (vivía, soñaba), indefinido — законченное действие (encontré, vino).',
			pairs: [
				{ es: 'Hace un año encontré una carta.', ru: 'Год назад я нашёл письмо.' },
				{ es: 'Mi abuela me dijo que la había recibido.', ru: 'Бабушка сказала, что получила его.' },
				{ es: 'Él vivía al otro lado del mar.', ru: 'Он жил по ту сторону моря.' },
				{ es: 'Soñaba con conocer nuestra tierra.', ru: 'Он мечтал увидеть нашу землю.' }
			]
		}
	},
	{
		id: 'vocab',
		title: 'Словарь',
		swipeable: false,
		content: {
			type: 'vocab',
			words: [
				{ es: 'el año', ru: 'год' },
				{ es: 'la carta', ru: 'письмо' },
				{ es: 'el cajón', ru: 'ящик' },
				{ es: 'la lengua', ru: 'язык' },
				{ es: 'el amigo', ru: 'друг' },
				{ es: 'la tierra', ru: 'земля' },
				{ es: 'la calle', ru: 'улица' },
				{ es: 'el río', ru: 'река' },
				{ es: 'el mercado', ru: 'рынок' },
				{ es: 'la mañana', ru: 'утро' }
			]
		}
	}
];
