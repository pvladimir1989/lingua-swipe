import type { Lesson } from '$lib/types';

// Материал о ребёнке: русский, английский, арабский, испанский.
export const babyLessons: Lesson[] = [
	{
		id: 'baby-day',
		title: 'Малыш: день',
		subtitle: 'Рассказ о дне',
		lang: 'en',
		sections: [
			{
				id: 'text',
				title: 'Рассказ о дне',
				swipeable: true,
				content: {
					type: 'parallel',
					pairs: [
						{ en: 'I spent the day with my three-month-old son.', es: 'Pasé el día con mi hijo de tres meses.', ar: 'قضيت اليوم مع ابني البالغ من العمر ثلاثة أشهر.', ru: 'Я провёл день со своим трёхмесячным сыном.' },
						{ en: 'I had to wake my son up because he had to eat.', es: 'Tuve que despertar a mi hijo porque tenía que comer.', ar: 'اضطررت إلى إيقاظ ابني لأنه كان عليه أن يأكل.', ru: 'Мне пришлось разбудить сына, потому что ему нужно было поесть.' },
						{ en: 'I dressed my son, and we went for a walk with his grandfather.', es: 'Vestí a mi hijo y salimos a pasear con su abuelo.', ar: 'ألبست ابني ملابسه وخرجنا للتنزه مع جده.', ru: 'Я одел сына, и мы с дедушкой пошли гулять.' },
						{ en: 'Two hours later, we came back home, played, and my son fell asleep.', es: 'Dos horas después volvimos a casa, jugamos y mi hijo se quedó dormido.', ar: 'بعد ساعتين عدنا إلى المنزل ولعبنا ثم نام ابني.', ru: 'Через два часа мы вернулись домой, поиграли, и сын уснул.' }
					]
				}
			},
			{
				id: 'words',
				title: 'Слова для рассказа',
				swipeable: false,
				content: {
					type: 'vocab',
					words: [
						{ en: 'during the day', es: 'durante el día', ar: 'خلال النهار', ru: 'в течение дня' },
						{ en: 'to describe', es: 'describir', ar: 'يصف', ru: 'описывать' },
						{ en: 'to put an idea into words', es: 'expresar una idea con palabras', ar: 'يعبر عن فكرة', ru: 'выразить мысль словами' },
						{ en: 'to ask a question', es: 'hacer una pregunta', ar: 'يطرح سؤالا', ru: 'задать вопрос' },
						{ en: 'I had to wake my son up', es: 'Tuve que despertar a mi hijo', ar: 'اضطررت إلى إيقاظ ابني', ru: 'мне пришлось разбудить сына' },
						{ en: 'He had to eat', es: 'Tenía que comer', ar: 'كان عليه أن يأكل', ru: 'ему нужно было поесть' },
						{ en: 'He is three months old', es: 'Tiene tres meses', ar: 'عمره ثلاثة أشهر', ru: 'ему три месяца' },
						{ en: 'grandfather / grandpa', es: 'abuelo', ar: 'الجد', ru: 'дедушка' },
						{ en: 'outside', es: 'fuera / en la calle', ar: 'في الخارج', ru: 'на улице' },
						{ en: 'two hours later', es: 'dos horas después', ar: 'بعد ساعتين', ru: 'через два часа' },
						{ en: 'I dressed my son', es: 'Vestí a mi hijo', ar: 'ألبست ابني ملابسه', ru: 'я одел сына' },
						{ en: 'he fell asleep', es: 'se quedó dormido', ar: 'نام', ru: 'он заснул' },
						{ en: 'he was in a good mood', es: 'estaba de buen humor', ar: 'كان في مزاج جيد', ru: 'он был в хорошем настроении' }
					]
				}
			}
		]
	},
	{
		id: 'baby-practice',
		title: 'Практика',
		subtitle: 'Рассказы из испанской практики',
		sections: [
			{
				id: 'story1',
				title: 'Рассказ 1',
				swipeable: true,
				content: {
					type: 'parallel',
					pairs: [
						{ es: 'Por la mañana fuimos al hospital con mi hijo, su madre y su abuela.', ru: 'Утром мы поехали в больницу с моим сыном, его мамой и бабушкой.' },
						{ es: 'Después de la visita, regresamos a casa.', ru: 'После посещения мы вернулись домой.' },
						{ es: 'Como siempre, mi hijo tomó leche y se quedó dormido.', ru: 'Как обычно, сын выпил молоко и заснул.' },
						{ es: 'Cuando se despertó, estaba de buen humor.', ru: 'Когда он проснулся, у него было хорошее настроение.' },
						{ es: 'Jugó con sus juguetes y yo lo cuidaba.', ru: 'Он играл с игрушками, а я за ним присматривал.' }
					]
				}
			},
			{
				id: 'story2',
				title: 'Рассказ 2',
				swipeable: true,
				content: {
					type: 'parallel',
					pairs: [
						{ es: 'Antes de salir, lo vestí con ropa abrigada: le puse un body de manga larga y un gorrito.', ru: 'Перед выходом я одел его тепло: надел боди с длинными рукавами и шапочку.' },
						{ es: 'Después abroché los botones a presión y lo cogí en brazos.', ru: 'Потом застегнул кнопки и взял его на руки.' },
						{ es: 'Tras volver a casa, tomó leche.', ru: 'После возвращения домой он выпил молоко.' },
						{ es: 'Le ayudé a eructar y le limpié la barbilla.', ru: 'Я помог ему отрыгнуть воздух и вытер его подбородок.' },
						{ es: 'Luego lo acosté en su cuna y se quedó dormido.', ru: 'Затем я уложил его в кроватку, и он заснул.' },
						{ es: 'Después de la siesta se despertó de buen humor.', ru: 'После дневного сна он проснулся в хорошем настроении.' },
						{ es: 'Le enseñé un juguete suave; estiró la mano para cogerlo e intentó sujetarlo.', ru: 'Я показал ему мягкую игрушку; он протянул руку, чтобы взять её, и попытался удержать.' },
						{ es: 'Jugamos un rato mientras yo lo vigilaba de cerca.', ru: 'Мы поиграли немного, а я внимательно за ним следил.' }
					]
				}
			}
		]
	},
	{
		id: 'baby-sleep',
		title: 'Сон и прогулка',
		subtitle: 'Действия, сон и прогулка',
		lang: 'en',
		sections: [
			{
				id: 'vocab',
				title: 'Действия, сон и прогулка',
				swipeable: false,
				content: {
					type: 'vocab',
					words: [
						{ en: 'pick him up', es: 'cogerlo en brazos', ar: 'أحمله بين ذراعي', ru: 'взять его на руки' },
						{ en: 'lift him into my arms', es: 'levantarlo y cogerlo en brazos', ar: 'أرفعه وأحمله بين ذراعي', ru: 'поднять его к себе на руки' },
						{ en: 'scoop him up', es: 'alzarlo de un movimiento', ar: 'أرفعه بسرعة وأحمله', ru: 'подхватить его на руки' },
						{ en: 'hold him', es: 'tenerlo en brazos', ar: 'أحمله بين ذراعي', ru: 'держать его на руках' },
						{ en: 'put him down', es: 'dejarlo / acostarlo', ar: 'أضعه', ru: 'положить его' },
						{ en: 'lay him down', es: 'acostarlo', ar: 'أضعه مستلقيا', ru: 'положить его лёжа' },
						{ en: 'crib / cot', es: 'cuna', ar: 'سرير طفل', ru: 'детская кроватка' },
						{ en: 'calm down', es: 'tranquilizarse', ar: 'يهدأ', ru: 'успокоиться' },
						{ en: 'calm him down', es: 'tranquilizarlo', ar: 'أهدئه', ru: 'успокоить его' },
						{ en: 'settle down', es: 'tranquilizarse antes de dormir', ar: 'يهدأ ويستعد للنوم', ru: 'успокоиться перед сном' },
						{ en: 'drift off', es: 'quedarse dormido poco a poco', ar: 'يغفو تدريجيا', ru: 'постепенно заснуть' },
						{ en: 'fall asleep', es: 'quedarse dormido', ar: 'ينام', ru: 'заснуть' },
						{ en: 'wake the baby up', es: 'despertar al bebé', ar: 'يوقظ الطفل', ru: 'разбудить ребёнка' },
						{ en: 'go for a walk', es: 'salir a pasear', ar: 'يخرج للتنزه', ru: 'пойти гулять' },
						{ en: 'come back home', es: 'volver a casa', ar: 'يعود إلى المنزل', ru: 'вернуться домой' }
					]
				}
			},
			{
				id: 'example',
				title: 'Пример',
				swipeable: false,
				content: {
					type: 'grammar',
					explanation: 'settle down — успокоиться перед сном; drift off — постепенно заснуть.',
					pairs: [
						{ en: 'Every day I put him in his crib, and after a few minutes he settles down and drifts off.', es: 'Todos los días lo acuesto en su cuna y, después de unos minutos, se tranquiliza y se queda dormido.', ar: 'كل يوم أضعه في سريره، وبعد بضع دقائق يهدأ ويغفو.', ru: 'Каждый день я кладу его в кроватку, и через несколько минут он успокаивается и засыпает.' }
					]
				}
			}
		]
	},
	{
		id: 'baby-clothes',
		title: 'Одежда',
		subtitle: 'Одежда, части одежды и застёжки',
		lang: 'en',
		sections: [
			{
				id: 'vocab',
				title: 'Одежда и одевание',
				swipeable: false,
				content: {
					type: 'vocab',
					words: [
						{ en: 'dress him', es: 'vestirlo', ar: 'ألبسه ملابسه', ru: 'одеть его' },
						{ en: 'dress him in warm clothes', es: 'vestirlo con ropa abrigada', ar: 'ألبسه ملابس دافئة', ru: 'одеть его тепло' },
						{ en: 'put a hat on him', es: 'ponerle un gorrito', ar: 'أضع قبعة على رأسه', ru: 'надеть на него шапочку' },
						{ en: 'put on / take off', es: 'ponerse / quitarse', ar: 'يلبس / يخلع', ru: 'надеть / снять' },
						{ en: 'fasten', es: 'abrochar', ar: 'يغلق المشبك أو الزر', ru: 'застегнуть' },
						{ en: 'fasten the snaps', es: 'abrochar los botones a presión', ar: 'يغلق الأزرار الضاغطة', ru: 'застегнуть кнопки' },
						{ en: 'zip up / unzip', es: 'subir / bajar la cremallera', ar: 'يغلق السحاب / يفتح السحاب', ru: 'застегнуть / расстегнуть молнию' },
						{ en: 'button up / unbutton', es: 'abotonar / desabotonar', ar: 'يغلق الأزرار / يفتح الأزرار', ru: 'застегнуть / расстегнуть пуговицы' },
						{ en: 'onesie / baby bodysuit', es: 'body de bebé', ar: 'بدلة قطعة واحدة للرضيع', ru: 'боди для малыша' },
						{ en: 'long-sleeved onesie', es: 'body de manga larga', ar: 'بدلة قطعة واحدة بأكمام طويلة', ru: 'боди с длинными рукавами' },
						{ en: 'fleece suit', es: 'mono de forro polar', ar: 'بدلة من الصوف الصناعي', ru: 'флисовый комбинезон' },
						{ en: 'snowsuit', es: 'mono de invierno', ar: 'بدلة شتوية مبطنة', ru: 'зимний комбинезон' },
						{ en: 'knitted hat', es: 'gorrito de punto', ar: 'قبعة محبوكة', ru: 'вязаная шапочка' },
						{ en: 'mittens', es: 'manoplas', ar: 'قفازات بلا أصابع منفصلة', ru: 'варежки' }
					]
				}
			},
			{
				id: 'parts',
				title: 'Части одежды и застёжки',
				swipeable: false,
				content: {
					type: 'vocab',
					words: [
						{ en: 'sleeves', es: 'mangas', ar: 'أكمام', ru: 'рукава' },
						{ en: 'legs of a suit', es: 'perneras del mono', ar: 'ساقا البدلة', ru: 'штанины комбинезона' },
						{ en: 'zipper', es: 'cremallera', ar: 'سحاب', ru: 'молния' },
						{ en: 'button', es: 'botón', ar: 'زر', ru: 'пуговица' },
						{ en: 'buttonhole', es: 'ojal', ar: 'عروة الزر', ru: 'петля для пуговицы' },
						{ en: 'snap', es: 'botón a presión', ar: 'زر ضاغط', ru: 'кнопка-застёжка' },
						{ en: 'string', es: 'cordón', ar: 'خيط / رباط', ru: 'шнурок, верёвочка' },
						{ en: 'hood', es: 'capucha', ar: 'غطاء الرأس', ru: 'капюшон' },
						{ en: 'soft', es: 'suave', ar: 'ناعم', ru: 'мягкий' },
						{ en: 'warm', es: 'abrigado / cálido', ar: 'دافئ', ru: 'тёплый' },
						{ en: 'thick', es: 'grueso', ar: 'سميك', ru: 'толстый, плотный' },
						{ en: 'one-piece', es: 'de una pieza', ar: 'قطعة واحدة', ru: 'цельный' },
						{ en: 'outer layer', es: 'capa exterior', ar: 'الطبقة الخارجية من الملابس', ru: 'верхний слой одежды' },
						{ en: 'underneath', es: 'debajo', ar: 'تحت شيء', ru: 'под чем-то' },
						{ en: 'attached to', es: 'sujeto a', ar: 'مثبت بـ', ru: 'прикреплён к' },
						{ en: 'sewn onto', es: 'cosido a', ar: 'مخيط على', ru: 'пришит к' }
					]
				}
			},
			{
				id: 'example',
				title: 'Пример',
				swipeable: false,
				content: {
					type: 'grammar',
					explanation: 'attached to — прикреплён к; sewn onto — пришит к.',
					pairs: [
						{ en: 'We lost one of his mittens even though it was attached to his snowsuit with a string.', es: 'Perdimos una de sus manoplas, aunque estaba atada al mono de invierno con un cordón.', ar: 'فقدنا إحدى قفازاته رغم أنها كانت مربوطة ببدلته الشتوية بخيط.', ru: 'Мы потеряли одну из его варежек, хотя она была привязана шнурком к зимнему комбинезону.' }
					]
				}
			}
		]
	},
	{
		id: 'baby-feeding',
		title: 'Кормление',
		subtitle: 'Кормление и уход',
		lang: 'en',
		sections: [
			{
				id: 'vocab',
				title: 'Кормление и уход',
				swipeable: false,
				content: {
					type: 'vocab',
					words: [
						{ en: 'feed the baby', es: 'dar de comer al bebé', ar: 'يطعم الرضيع', ru: 'кормить малыша' },
						{ en: 'burp', es: 'eructar', ar: 'يتجشأ', ru: 'отрыгнуть воздух' },
						{ en: 'burp the baby', es: 'ayudar al bebé a eructar', ar: 'يساعد الرضيع على التجشؤ', ru: 'помочь малышу отрыгнуть воздух' },
						{ en: 'wind the baby', es: 'ayudar al bebé a eructar', ar: 'يساعد الرضيع على التجشؤ', ru: 'помочь малышу отрыгнуть воздух; британский вариант' },
						{ en: 'spit up', es: 'devolver un poco de leche', ar: 'يرجع قليلا من الحليب', ru: 'срыгнуть немного молока' },
						{ en: 'wipe off', es: 'limpiar / quitar con un paño', ar: 'يمسح عن سطح شيء', ru: 'вытереть с поверхности' },
						{ en: 'drool', es: 'baba; babear', ar: 'لعاب؛ يسيل لعابه', ru: 'слюна; пускать слюни' },
						{ en: 'bib', es: 'babero', ar: 'مريلة الطفل', ru: 'слюнявчик' },
						{ en: 'wipe away the drool', es: 'limpiarle la baba', ar: 'يمسح اللعاب', ru: 'вытереть слюну' },
						{ en: 'catch the drool', es: 'recoger la baba', ar: 'يمتص اللعاب', ru: 'впитывать слюну' },
						{ en: 'get in the way', es: 'estorbar', ar: 'يعيق', ru: 'мешать' }
					]
				}
			},
			{
				id: 'example',
				title: 'Примеры',
				swipeable: false,
				content: {
					type: 'grammar',
					explanation: 'burp — выходит воздух; spit up — возвращается немного молока.',
					pairs: [
						{ en: 'I burped him after feeding.', es: 'Le ayudé a eructar después de darle de comer.', ar: 'ساعدته على التجشؤ بعد الرضاعة.', ru: 'Я помог ему отрыгнуть воздух после кормления.' },
						{ en: 'He spat up a little milk.', es: 'Devolvió un poco de leche.', ar: 'أرجع قليلا من الحليب.', ru: 'Он срыгнул немного молока.' },
						{ en: 'I wiped the milk off his chin.', es: 'Le limpié la leche de la barbilla.', ar: 'مسحت الحليب عن ذقنه.', ru: 'Я вытер молоко с его подбородка.' }
					]
				}
			}
		]
	},
	{
		id: 'baby-play',
		title: 'Игра',
		subtitle: 'Игра и безопасность',
		lang: 'en',
		sections: [
			{
				id: 'vocab',
				title: 'Игра и безопасность',
				swipeable: false,
				content: {
					type: 'vocab',
					words: [
						{ en: 'roll over', es: 'darse la vuelta', ar: 'يتقلب', ru: 'перевернуться' },
						{ en: 'fall off the bed', es: 'caerse de la cama', ar: 'يسقط من السرير', ru: 'упасть с кровати' },
						{ en: 'keep an eye on him', es: 'vigilarlo de cerca / estar pendiente de él', ar: 'أراقبه عن كثب', ru: 'присматривать за ним' },
						{ en: 'reach for a toy', es: 'estirar la mano para coger un juguete', ar: 'يمد يده نحو لعبة', ru: 'тянуться к игрушке' },
						{ en: 'hold on to it', es: 'sujetarlo / no soltarlo', ar: 'يتمسك به ولا يتركه', ru: 'держать и не отпускать' },
						{ en: 'look after the baby', es: 'cuidar al bebé', ar: 'يعتني بالرضيع', ru: 'заботиться о малыше' },
						{ en: 'play with toys', es: 'jugar con juguetes', ar: 'يلعب بالألعاب', ru: 'играть с игрушками' },
						{ en: 'be in a good mood', es: 'estar de buen humor', ar: 'يكون في مزاج جيد', ru: 'быть в хорошем настроении' }
					]
				}
			},
			{
				id: 'example',
				title: 'Примеры',
				swipeable: false,
				content: {
					type: 'grammar',
					explanation: 'В английском, когда ребёнок тянется к игрушке, используется reach for the toy.',
					pairs: [
						{ en: 'He reaches for the toy.', es: 'Estira la mano para coger el juguete.', ar: 'يمد يده نحو اللعبة.', ru: 'Он тянется к игрушке.' },
						{ en: 'He holds on to it.', es: 'La sujeta y no la suelta.', ar: 'يتمسك بها ولا يتركها.', ru: 'Он держит её и не отпускает.' },
						{ en: 'He might roll over and fall off the bed.', es: 'Podría darse la vuelta y caerse de la cama.', ar: 'قد يتقلب ويسقط من السرير.', ru: 'Он может перевернуться и упасть с кровати.' }
					]
				}
			}
		]
	}
];
