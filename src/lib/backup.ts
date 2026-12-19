import { Capacitor, registerPlugin } from '@capacitor/core';
import type { CardProgress, ProgressData } from '#lib/progress.svelte.ts';

export const BACKUP_APP_ID = 'arabisa';
export const BACKUP_VERSION = 1;
export const MAX_BACKUP_BYTES = 5 * 1024 * 1024;

const LEITNER_MAX_BOX = 5;
const LEITNER_MASTERED_BOX = 3;
const DAY_KEY_RE = /^\d{4}-\d{2}-\d{2}$/;
const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

export interface BackupEnvelope {
	app: typeof BACKUP_APP_ID;
	version: typeof BACKUP_VERSION;
	exportedAt: string;
	data: ProgressData;
}

export interface ProgressSummary {
	completedLessons: number;
	cardsStudied: number;
	cardsMastered: number;
	starredWords: number;
	mistakes: number;
	streak: number;
}

export interface ParsedBackup {
	exportedAt: string | null;
	data: ProgressData;
	summary: ProgressSummary;
}

export type ParseBackupResult = { ok: true; backup: ParsedBackup } | { ok: false; error: string };

interface ProgressBackupNativePlugin {
	exportFile(options: {
		filename: string;
		content: string;
	}): Promise<{ saved: boolean; cancelled?: boolean; filename?: string }>;
	importFile(): Promise<{ content?: string; filename?: string; cancelled?: boolean }>;
}

const ProgressBackupNative = registerPlugin<ProgressBackupNativePlugin>('ProgressBackup');

function isPlainObject(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function sanitizeStringList(value: unknown): string[] {
	if (!Array.isArray(value)) return [];
	const seen = new Set<string>();
	const result: string[] = [];
	for (const item of value) {
		if (typeof item !== 'string') continue;
		const trimmed = item.trim();
		if (!trimmed || seen.has(trimmed)) continue;
		seen.add(trimmed);
		result.push(trimmed);
	}
	return result;
}

function sanitizeCards(value: unknown): Record<string, CardProgress> {
	if (!isPlainObject(value)) return {};
	const cards: Record<string, CardProgress> = {};
	for (const [id, entry] of Object.entries(value)) {
		if (!id || FORBIDDEN_KEYS.has(id) || !isPlainObject(entry)) continue;
		const box = entry.box;
		const reviews = entry.reviews;
		const last = entry.last;
		if (
			typeof box !== 'number' ||
			!Number.isFinite(box) ||
			typeof reviews !== 'number' ||
			!Number.isFinite(reviews) ||
			typeof last !== 'number' ||
			!Number.isFinite(last)
		) {
			continue;
		}
		cards[id] = {
			box: Math.min(LEITNER_MAX_BOX, Math.max(0, Math.floor(box))),
			reviews: Math.max(0, Math.floor(reviews)),
			last: Math.max(0, Math.floor(last))
		};
	}
	return cards;
}

export function buildBackupFilename(date = new Date()): string {
	const yyyy = date.getFullYear();
	const mm = String(date.getMonth() + 1).padStart(2, '0');
	const dd = String(date.getDate()).padStart(2, '0');
	return `arabisa-backup-${yyyy}-${mm}-${dd}.json`;
}

export function summarizeProgress(data: ProgressData): ProgressSummary {
	const cardEntries = Object.values(data.cards ?? {});
	let cardsMastered = 0;
	for (const entry of cardEntries) {
		if (entry.box >= LEITNER_MASTERED_BOX) cardsMastered++;
	}
	return {
		completedLessons: (data.completedLessons ?? []).length,
		cardsStudied: cardEntries.length,
		cardsMastered,
		starredWords: (data.starredWords ?? []).length,
		mistakes: (data.mistakeIds ?? []).length,
		streak: data.streak ?? 0
	};
}

export function serializeBackup(data: ProgressData, now = new Date()): string {
	const envelope: BackupEnvelope = {
		app: BACKUP_APP_ID,
		version: BACKUP_VERSION,
		exportedAt: now.toISOString(),
		data
	};
	return JSON.stringify(envelope, null, 2);
}

export function parseBackupJson(raw: string): ParseBackupResult {
	if (typeof raw !== 'string' || !raw.trim()) {
		return { ok: false, error: 'File cadangan kosong.' };
	}

	if (new TextEncoder().encode(raw).length > MAX_BACKUP_BYTES) {
		return { ok: false, error: 'Ukuran file cadangan terlalu besar (maksimal 5 MB).' };
	}

	let parsed: unknown;
	try {
		parsed = JSON.parse(raw);
	} catch {
		return {
			ok: false,
			error: 'File bukan format JSON yang valid. Pastikan kamu memilih file cadangan dari Arabisa.'
		};
	}

	if (!isPlainObject(parsed)) {
		return { ok: false, error: 'Struktur file cadangan tidak valid.' };
	}

	if (parsed.app !== BACKUP_APP_ID) {
		return {
			ok: false,
			error: 'File ini bukan file cadangan dari Arabisa.'
		};
	}

	if (typeof parsed.version !== 'number' || !Number.isInteger(parsed.version)) {
		return { ok: false, error: 'Format versi file cadangan tidak dikenali.' };
	}

	if (parsed.version > BACKUP_VERSION) {
		return {
			ok: false,
			error:
				'File cadangan dibuat dengan versi Arabisa yang lebih baru. Perbarui aplikasi terlebih dahulu.'
		};
	}

	if (parsed.version < 1) {
		return { ok: false, error: 'Format versi file cadangan tidak valid.' };
	}

	if (!isPlainObject(parsed.data)) {
		return { ok: false, error: 'Data progres di dalam file cadangan tidak ditemukan atau rusak.' };
	}

	const rawData = parsed.data;
	if (rawData.cards !== undefined && !isPlainObject(rawData.cards)) {
		return { ok: false, error: 'Data kartu hafalan di dalam file cadangan tidak valid.' };
	}

	const cards = sanitizeCards(rawData.cards);
	const streak =
		typeof rawData.streak === 'number' && Number.isFinite(rawData.streak) && rawData.streak >= 0
			? Math.floor(rawData.streak)
			: 0;
	const lastStudyDay =
		typeof rawData.lastStudyDay === 'string' && DAY_KEY_RE.test(rawData.lastStudyDay)
			? rawData.lastStudyDay
			: null;
	const front = rawData.front === 'id' ? 'id' : 'ar';
	const theme = rawData.theme === 'dark' ? 'dark' : rawData.theme === 'light' ? 'light' : undefined;
	const speechSpeed = rawData.speechSpeed === 0.8 ? 0.8 : 1.0;
	const haptics = typeof rawData.haptics === 'boolean' ? rawData.haptics : true;

	const data: ProgressData = {
		cards,
		streak,
		lastStudyDay,
		front,
		completedLessons: sanitizeStringList(rawData.completedLessons),
		...(theme ? { theme } : {}),
		speechSpeed,
		haptics,
		mistakeIds: sanitizeStringList(rawData.mistakeIds),
		starredWords: sanitizeStringList(rawData.starredWords)
	};

	const exportedAt =
		typeof parsed.exportedAt === 'string' && !Number.isNaN(Date.parse(parsed.exportedAt))
			? parsed.exportedAt
			: null;

	return {
		ok: true,
		backup: {
			exportedAt,
			data,
			summary: summarizeProgress(data)
		}
	};
}

export function isNativeBackupPlatform(): boolean {
	return Capacitor.isNativePlatform();
}

export async function exportProgressFile(
	data: ProgressData
): Promise<{ status: 'saved'; filename: string } | { status: 'cancelled' }> {
	const filename = buildBackupFilename();
	const content = serializeBackup(data);

	if (Capacitor.isNativePlatform()) {
		const res = await ProgressBackupNative.exportFile({ filename, content });
		if (res.cancelled || !res.saved) {
			return { status: 'cancelled' };
		}
		return { status: 'saved', filename: res.filename || filename };
	}

	const blob = new Blob([content], { type: 'application/json;charset=utf-8' });
	const url = URL.createObjectURL(blob);
	const link = document.createElement('a');
	link.href = url;
	link.download = filename;
	link.style.display = 'none';
	document.body.appendChild(link);
	link.click();
	link.remove();
	setTimeout(() => URL.revokeObjectURL(url), 1000);
	return { status: 'saved', filename };
}

export async function pickNativeBackupFile(): Promise<
	{ status: 'picked'; content: string; filename: string } | { status: 'cancelled' }
> {
	const res = await ProgressBackupNative.importFile();
	if (res.cancelled || typeof res.content !== 'string') {
		return { status: 'cancelled' };
	}
	return {
		status: 'picked',
		content: res.content,
		filename: res.filename || 'cadangan.json'
	};
}

export async function readWebBackupFile(file: File): Promise<string> {
	if (file.size > MAX_BACKUP_BYTES) {
		throw new Error('Ukuran file cadangan terlalu besar (maksimal 5 MB).');
	}
	return await file.text();
}
