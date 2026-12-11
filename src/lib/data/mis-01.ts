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
				{ es: 'Hace un año encontré una carta vieja en el cajón de mi abuela.', fr: 'Il y a un an, j’ai trouvé une vieille lettre dans le tiroir de ma grand-mère.', ar: 'قبل سنة وجدتُ رسالةً قديمة في درج جدّتي.', ru: 'Год назад я нашёл старое письмо в ящике бабушки.' },
				{ es: 'La carta estaba escrita en una lengua que yo no conocía.', fr: 'La lettre était écrite dans une langue que je ne connaissais pas.', ar: 'كانت الرسالة مكتوبةً بلغةٍ لا أعرفها.', ru: 'Письмо было написано на языке, которого я не знал.' },
				{ es: 'Mi abuela me dijo que la había recibido de un amigo lejano.', fr: 'Ma grand-mère m’a dit qu’elle l’avait reçue d’un ami lointain.', ar: 'قالت لي جدّتي إنّها تلقّتها من صديقٍ بعيد.', ru: 'Бабушка сказала, что получила его от далёкого друга.' },
				{ es: 'Él vivía al otro lado del mar y soñaba con conocer nuestra tierra.', fr: 'Il vivait de l’autre côté de la mer et rêvait de connaître notre pays.', ar: 'كان يعيش في الضفّة الأخرى من البحر ويحلم بأن يزور أرضنا.', ru: 'Он жил по ту сторону моря и мечтал увидеть нашу землю.' },
				{ es: 'En la carta describía su ciudad: las calles pequeñas, el río, el mercado por la mañana.', fr: 'Dans la lettre, il décrivait sa ville : les ruelles, la rivière, le marché du matin.', ar: 'وفي الرسالة كان يصف مدينته: الأزقّة الضيّقة، والنهر، والسوق في الصباح.', ru: 'В письме он описывал свой город: узкие улицы, реку, утренний рынок.' },
				{ es: 'Nunca vino. Pero su carta sigue viva.', fr: 'Il n’est jamais venu. Mais sa lettre est toujours vivante.', ar: 'لم يأتِ قطّ. لكنّ رسالته ما زالت حيّة.', ru: 'Он так и не приехал. Но его письмо живёт.' },
				{ es: 'Y ahora, cuando la leo, siento que hablo con él.', fr: 'Et maintenant, quand je la lis, j’ai l’impression de lui parler.', ar: 'والآن، حين أقرؤها، أشعر أنّني أتحدّث معه.', ru: 'И теперь, когда я его читаю, я чувствую, что говорю с ним.' }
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
				{ es: 'Hace un año encontré una carta.', fr: 'Il y a un an, j’ai trouvé une lettre.', ar: 'قبل سنة وجدتُ رسالة.', ru: 'Год назад я нашёл письмо.' },
				{ es: 'Mi abuela me dijo que la había recibido.', fr: 'Ma grand-mère m’a dit qu’elle l’avait reçue.', ar: 'قالت لي جدّتي إنّها تلقّتها.', ru: 'Бабушка сказала, что получила его.' },
				{ es: 'Él vivía al otro lado del mar.', fr: 'Il vivait de l’autre côté de la mer.', ar: 'كان يعيش في الضفّة الأخرى من البحر.', ru: 'Он жил по ту сторону моря.' },
				{ es: 'Soñaba con conocer nuestra tierra.', fr: 'Il rêvait de connaître notre pays.', ar: 'كان يحلم بأن يزور أرضنا.', ru: 'Он мечтал увидеть нашу землю.' }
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
				{ es: 'el año', fr: 'l’année', ar: 'السنة', ru: 'год' },
				{ es: 'la carta', fr: 'la lettre', ar: 'الرسالة', ru: 'письмо' },
				{ es: 'el cajón', fr: 'le tiroir', ar: 'الدرج', ru: 'ящик' },
				{ es: 'la lengua', fr: 'la langue', ar: 'اللغة', ru: 'язык' },
				{ es: 'el amigo', fr: 'l’ami', ar: 'الصديق', ru: 'друг' },
				{ es: 'la tierra', fr: 'la terre', ar: 'الأرض', ru: 'земля' },
				{ es: 'la calle', fr: 'la rue', ar: 'الشارع', ru: 'улица' },
				{ es: 'el río', fr: 'la rivière', ar: 'النهر', ru: 'река' },
				{ es: 'el mercado', fr: 'le marché', ar: 'السوق', ru: 'рынок' },
				{ es: 'la mañana', fr: 'le matin', ar: 'الصباح', ru: 'утро' }
			]
		}
	}
];
