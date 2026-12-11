// Проверяет static/content.json перед сборкой: в JSON нет типов, и опечатка
// иначе проявилась бы только на телефоне.
import { readFileSync } from 'node:fs';

const FILE = new URL('../static/content.json', import.meta.url);

const LANGS = new Set(['en', 'es', 'fr', 'ar', 'ru']);
const TYPES = new Set(['parallel', 'grammar', 'vocab']);

/** Допустимые ключи на каждом уровне. Неизвестный ключ — почти всегда опечатка. */
const BOOK_KEYS = new Set(['id', 'title', 'lessons']);
const LESSON_KEYS = new Set(['id', 'title', 'subtitle', 'sections', 'lang']);
const SECTION_KEYS = new Set(['id', 'title', 'swipeable', 'content']);
const CONTENT_KEYS = new Set(['type', 'pairs', 'words', 'explanation']);
const LINE_KEYS = LANGS;

const errors = [];

function checkKeys(obj, allowed, where) {
	for (const key of Object.keys(obj)) {
		if (!allowed.has(key)) errors.push(`${where}: неизвестное поле «${key}»`);
	}
}

function checkString(obj, key, where) {
	if (typeof obj[key] !== 'string' || obj[key].length === 0) {
		errors.push(`${where}: поле «${key}» должно быть непустой строкой`);
	}
}

function checkUniqueIds(items, where) {
	const seen = new Set();
	for (const item of items) {
		if (seen.has(item.id)) errors.push(`${where}: повторяющийся id «${item.id}»`);
		seen.add(item.id);
	}
}

function checkLine(line, where) {
	if (line === null || typeof line !== 'object') {
		errors.push(`${where}: строка должна быть объектом`);
		return;
	}
	checkKeys(line, LINE_KEYS, where);
	checkString(line, 'es', where);
	checkString(line, 'ru', where);
	for (const lang of ['en', 'fr', 'ar']) {
		if (line[lang] !== undefined && (typeof line[lang] !== 'string' || line[lang].length === 0)) {
			errors.push(`${where}: поле «${lang}» должно быть непустой строкой или отсутствовать`);
		}
	}
}

function checkLines(lines, where) {
	if (!Array.isArray(lines) || lines.length === 0) {
		errors.push(`${where}: ожидается непустой массив`);
		return;
	}
	lines.forEach((line, i) => checkLine(line, `${where}[${i}]`));
}

function checkSection(section, where) {
	if (section === null || typeof section !== 'object') {
		errors.push(`${where}: секция должна быть объектом`);
		return;
	}
	checkKeys(section, SECTION_KEYS, where);
	checkString(section, 'id', where);
	checkString(section, 'title', where);
	if (typeof section.swipeable !== 'boolean') errors.push(`${where}: поле «swipeable» должно быть true или false`);

	const content = section.content;
	const at = `${where}.content`;
	if (content === null || typeof content !== 'object') {
		errors.push(`${at}: должен быть объектом`);
		return;
	}
	checkKeys(content, CONTENT_KEYS, at);
	if (!TYPES.has(content.type)) {
		errors.push(`${at}: поле «type» должно быть одним из ${[...TYPES].join(', ')}`);
		return;
	}
	if (content.type === 'vocab') {
		checkLines(content.words, `${at}.words`);
		return;
	}
	checkLines(content.pairs, `${at}.pairs`);
	if (content.type === 'grammar' && content.explanation !== undefined && typeof content.explanation !== 'string') {
		errors.push(`${at}: поле «explanation» должно быть строкой`);
	}
}

let books;
try {
	books = JSON.parse(readFileSync(FILE, 'utf8'));
} catch (error) {
	console.error(`content.json не читается: ${error.message}`);
	process.exit(1);
}

if (!Array.isArray(books) || books.length === 0) {
	console.error('content.json: ожидается непустой массив книг');
	process.exit(1);
}
checkUniqueIds(books, 'books');

books.forEach((book, bi) => {
	const at = `books[${bi}]`;
	checkKeys(book, BOOK_KEYS, at);
	checkString(book, 'id', at);
	checkString(book, 'title', at);
	if (!Array.isArray(book.lessons) || book.lessons.length === 0) {
		errors.push(`${at}.lessons: ожидается непустой массив`);
		return;
	}
	checkUniqueIds(book.lessons, `${at}.lessons`);

	book.lessons.forEach((lesson, li) => {
		const where = `${at}.lessons[${li}]`;
		checkKeys(lesson, LESSON_KEYS, where);
		checkString(lesson, 'id', where);
		checkString(lesson, 'title', where);
		checkString(lesson, 'subtitle', where);
		if (lesson.lang !== undefined && !LANGS.has(lesson.lang)) {
			errors.push(`${where}: поле «lang» должно быть одним из ${[...LANGS].join(', ')}`);
		}
		if (!Array.isArray(lesson.sections) || lesson.sections.length === 0) {
			errors.push(`${where}.sections: ожидается непустой массив`);
			return;
		}
		checkUniqueIds(lesson.sections, `${where}.sections`);
		lesson.sections.forEach((section, si) => checkSection(section, `${where}.sections[${si}]`));
	});
});

if (errors.length > 0) {
	console.error(`content.json: ${errors.length} ошибок`);
	for (const error of errors) console.error(`  - ${error}`);
	process.exit(1);
}

const lessons = books.reduce((sum, book) => sum + book.lessons.length, 0);
console.log(`content.json: ок, книг ${books.length}, уроков ${lessons}`);
