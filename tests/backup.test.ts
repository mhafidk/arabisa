import { describe, expect, test } from 'bun:test';
import {
	BACKUP_APP_ID,
	BACKUP_VERSION,
	MAX_BACKUP_BYTES,
	buildBackupFilename,
	parseBackupJson,
	serializeBackup,
	summarizeProgress
} from '../src/lib/backup.ts';
import type { ProgressData } from '../src/lib/progress.svelte.ts';

describe('backup helpers', () => {
	test('buildBackupFilename formats local YYYY-MM-DD filename', () => {
		const date = new Date(2026, 11, 5, 14, 30, 0);
		expect(buildBackupFilename(date)).toBe('arabisa-backup-2026-12-05.json');
	});

	test('serializeBackup and parseBackupJson round-trip cleanly', () => {
		const original: ProgressData = {
			cards: {
				'l1-01': { box: 4, reviews: 6, last: 1765000000000 },
				'l1-02': { box: 1, reviews: 2, last: 1765000005000 },
				'l2-01': { box: 3, reviews: 3, last: 1765000010000 }
			},
			streak: 7,
			lastStudyDay: '2026-12-19',
			front: 'id',
			completedLessons: ['lesson-1', 'lesson-2'],
			theme: 'dark',
			speechSpeed: 0.8,
			haptics: false,
			mistakeIds: ['q-1-3', 'q-2-1'],
			starredWords: ['كِتَابٌ', 'قَلَمٌ']
		};

		const fixedNow = new Date('2026-12-19T11:30:00.000Z');
		const raw = serializeBackup(original, fixedNow);
		const parsed = parseBackupJson(raw);

		expect(parsed.ok).toBe(true);
		if (!parsed.ok) return;

		expect(parsed.backup.exportedAt).toBe('2026-12-19T11:30:00.000Z');
		expect(parsed.backup.data).toEqual(original);
		expect(parsed.backup.summary).toEqual({
			completedLessons: 2,
			cardsStudied: 3,
			cardsMastered: 2,
			starredWords: 2,
			mistakes: 2,
			streak: 7
		});
	});

	test('rejects empty, malformed, and non-Arabisa payloads', () => {
		expect(parseBackupJson('').ok).toBe(false);
		expect(parseBackupJson('{invalid json').ok).toBe(false);
		expect(parseBackupJson('[]').ok).toBe(false);
		expect(parseBackupJson(JSON.stringify({ app: 'other', version: 1, data: {} })).ok).toBe(false);
		expect(parseBackupJson(JSON.stringify({ app: BACKUP_APP_ID, version: 0, data: {} })).ok).toBe(
			false
		);
		expect(
			parseBackupJson(JSON.stringify({ app: BACKUP_APP_ID, version: BACKUP_VERSION + 1, data: {} }))
				.ok
		).toBe(false);
		expect(parseBackupJson(JSON.stringify({ app: BACKUP_APP_ID, version: 1, data: null })).ok).toBe(
			false
		);
		expect(
			parseBackupJson(JSON.stringify({ app: BACKUP_APP_ID, version: 1, data: { cards: 'bad' } })).ok
		).toBe(false);
	});

	test('rejects oversized payload above MAX_BACKUP_BYTES', () => {
		const huge = ' '.repeat(MAX_BACKUP_BYTES + 10);
		const result = parseBackupJson(huge);
		expect(result.ok).toBe(false);
	});

	test('sanitizes out-of-range fields, duplicate lists, and prototype keys', () => {
		const raw = `{
			"app": "arabisa",
			"version": 1,
			"exportedAt": "not-a-date",
			"data": {
				"cards": {
					"c1": { "box": 99, "reviews": 4.8, "last": 12345 },
					"c2": { "box": -3, "reviews": -1, "last": 0 },
					"bad": { "box": "x", "reviews": 1, "last": 1 },
					"__proto__": { "box": 5, "reviews": 1, "last": 1 },
					"constructor": { "box": 5, "reviews": 1, "last": 1 }
				},
				"streak": -4,
				"lastStudyDay": "invalid-date",
				"front": "unknown",
				"theme": "sepia",
				"speechSpeed": 2.0,
				"completedLessons": ["lesson-1", " lesson-1 ", "", 42, "lesson-2"],
				"mistakeIds": ["q1", "q1"],
				"starredWords": [" بَيْتٌ ", "بَيْتٌ"]
			}
		}`;

		const parsed = parseBackupJson(raw);
		expect(parsed.ok).toBe(true);
		if (!parsed.ok) return;

		expect(parsed.backup.exportedAt).toBeNull();
		expect(parsed.backup.data).toEqual({
			cards: {
				c1: { box: 5, reviews: 4, last: 12345 },
				c2: { box: 0, reviews: 0, last: 0 }
			},
			streak: 0,
			lastStudyDay: null,
			front: 'ar',
			completedLessons: ['lesson-1', 'lesson-2'],
			speechSpeed: 1.0,
			haptics: true,
			mistakeIds: ['q1'],
			starredWords: ['بَيْتٌ']
		});
		expect(Object.prototype.hasOwnProperty.call(parsed.backup.data.cards, '__proto__')).toBe(false);
		expect(Object.prototype.hasOwnProperty.call(parsed.backup.data.cards, 'constructor')).toBe(
			false
		);
	});

	test('summarizeProgress counts mastered cards at box >= 3', () => {
		const summary = summarizeProgress({
			cards: {
				a: { box: 0, reviews: 1, last: 1 },
				b: { box: 2, reviews: 2, last: 2 },
				c: { box: 3, reviews: 3, last: 3 },
				d: { box: 5, reviews: 5, last: 4 }
			},
			streak: 3,
			lastStudyDay: '2026-12-19',
			front: 'ar',
			completedLessons: ['lesson-1'],
			speechSpeed: 1.0,
			mistakeIds: ['q-1'],
			starredWords: ['قَلَمٌ']
		});

		expect(summary).toEqual({
			completedLessons: 1,
			cardsStudied: 4,
			cardsMastered: 2,
			starredWords: 1,
			mistakes: 1,
			streak: 3
		});
	});
});
