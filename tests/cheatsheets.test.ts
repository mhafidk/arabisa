import { describe, expect, test } from 'bun:test';
import { books } from '../src/lib/data/books.ts';
import { cheatsheets } from '../src/lib/data/cheatsheets.ts';
import { lessons } from '../src/lib/data/lessons.ts';

const HARAKAT_RE = /[\u064B-\u0652\u0670]/;
const DASH_RE = /[—–]/;

describe('grammar cheat sheets data integrity', () => {
	const validBookIds = new Set(books.map((b) => b.id));
	const validLessonIds = new Set(lessons.map((l) => l.id));

	test('has 8 unique, non-empty cheat sheets', () => {
		expect(cheatsheets.length).toBe(8);
		const ids = new Set(cheatsheets.map((s) => s.id));
		expect(ids.size).toBe(cheatsheets.length);

		for (const sheet of cheatsheets) {
			expect(sheet.title.trim().length).toBeGreaterThan(0);
			expect(sheet.arTitle.trim().length).toBeGreaterThan(0);
			expect(sheet.keyRules.length).toBeGreaterThan(0);
			expect(sheet.rows.length).toBeGreaterThan(0);
		}
	});

	test('references only valid book IDs and lesson IDs', () => {
		for (const sheet of cheatsheets) {
			expect(sheet.bookIds.length).toBeGreaterThan(0);
			for (const bookId of sheet.bookIds) {
				expect(validBookIds.has(bookId)).toBe(true);
			}
			expect(sheet.lessonIds.length).toBeGreaterThan(0);
			for (const lessonId of sheet.lessonIds) {
				expect(validLessonIds.has(lessonId)).toBe(true);
			}
		}
	});

	test('all Arabic titles and examples include harakat diacritics', () => {
		for (const sheet of cheatsheets) {
			expect(HARAKAT_RE.test(sheet.arTitle)).toBe(true);
			for (const row of sheet.rows) {
				expect(HARAKAT_RE.test(row.ar)).toBe(true);
				if (row.exampleAr) {
					expect(HARAKAT_RE.test(row.exampleAr)).toBe(true);
				}
			}
		}
	});

	test('contains zero em dashes or en dashes in user-facing copy', () => {
		for (const sheet of cheatsheets) {
			const texts = [
				sheet.title,
				sheet.subtitle,
				sheet.summary,
				sheet.tip ?? '',
				...sheet.keyRules,
				...sheet.rows.flatMap((r) => [r.label, r.meaning, r.exampleId ?? ''])
			];
			for (const t of texts) {
				expect(DASH_RE.test(t)).toBe(false);
			}
		}
	});
});
