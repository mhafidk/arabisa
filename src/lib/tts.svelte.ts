import { asset } from '$app/paths';
import { Capacitor, registerPlugin } from '@capacitor/core';
import { AUDIO_MANIFEST } from '#lib/data/audio-manifest.ts';
import { progress } from '#lib/progress.svelte.ts';

interface ArabicTtsNativePlugin {
	speak(options: { text: string; rate?: number; pitch?: number }): Promise<void>;
	stop(): Promise<void>;
	isSupported(): Promise<{ supported: boolean; voiceName?: string }>;
}

const ArabicTts = registerPlugin<ArabicTtsNativePlugin>('ArabicTts');

/**
 * Known male Arabic voice identifiers across desktop/mobile browsers,
 * Google Speech Services, Apple (Maged/Tarik), and Microsoft (Hamed/Naayf/Shakir).
 */
const MALE_VOICE_HINTS = [
	'hamed',
	'naayf',
	'maged',
	'tarik',
	'shakir',
	'omar',
	'ali',
	'basel',
	'fahed',
	'hamdan',
	'jamal',
	'khalid',
	'laith',
	'moaz',
	'muhammad',
	'rami',
	'reem-male',
	'tamer',
	'walid',
	'ar-xa-x-ard',
	'ar-xa-x-arb',
	'-ard-',
	'-arb-',
	'arabic+male',
	'arabic+adam',
	'arabic+alex',
	'arabic+david',
	'arabic+robert',
	'arabic+paul',
	'+male1',
	'+male2',
	'+male3',
	'male'
];

const FEMALE_VOICE_HINTS = [
	'zariyah',
	'fatima',
	'salma',
	'laila',
	'mariam',
	'amany',
	'amal',
	'amina',
	'dalal',
	'hala',
	'noura',
	'rana',
	'reem',
	'sana',
	'ar-xa-x-ara',
	'ar-xa-x-arc',
	'ar-xa-x-are',
	'-ara-',
	'-arc-',
	'-are-',
	'+female',
	'+alicia',
	'+andrea',
	'+annie',
	'+auntie',
	'+belinda',
	'+linda',
	'whisper',
	'croak',
	'demonic',
	'robot',
	'announcement',
	'female'
];

function findBestWebMaleArabicVoice(voices: SpeechSynthesisVoice[]): {
	voice: SpeechSynthesisVoice | null;
	isExplicitMale: boolean;
} {
	const arabicVoices = voices.filter((v) => {
		const lang = v.lang.toLowerCase();
		const name = v.name.toLowerCase();
		return (
			lang === 'ar' ||
			lang.startsWith('ar-') ||
			lang.startsWith('ar_') ||
			name === 'arabic' ||
			name.startsWith('arabic+') ||
			name.startsWith('arabic ')
		);
	});

	if (arabicVoices.length === 0) {
		return { voice: null, isExplicitMale: false };
	}

	let bestVoice: SpeechSynthesisVoice | null = null;
	let bestScore = -9999;
	let bestIsMale = false;

	for (const v of arabicVoices) {
		const name = `${v.name} ${v.voiceURI}`.toLowerCase();
		const lang = v.lang.toLowerCase();
		let score = 0;
		let isMale = false;

		if (v.localService) score += 20;
		if (lang === 'ar-sa' || lang === 'ar_sa') score += 30;
		else if (lang === 'ar') score += 25;

		if (v.name.toLowerCase() === 'arabic') {
			score += 45;
			isMale = true;
		}

		for (const hint of MALE_VOICE_HINTS) {
			if (name.includes(hint)) {
				score += 100;
				isMale = true;
				break;
			}
		}

		for (const hint of FEMALE_VOICE_HINTS) {
			if (name.includes(hint)) {
				score -= 120;
				isMale = false;
				break;
			}
		}

		if (score > bestScore) {
			bestScore = score;
			bestVoice = v;
			bestIsMale = isMale;
		}
	}

	return { voice: bestVoice, isExplicitMale: bestIsMale };
}

class TtsManager {
	/** Currently active text being spoken (or null if idle). */
	speakingText = $state<string | null>(null);
	#activeAudio: HTMLAudioElement | null = null;
	#cachedWebVoices: SpeechSynthesisVoice[] = [];
	#currentRequestId = 0;
	#fallbackTimer: ReturnType<typeof setTimeout> | null = null;

	constructor() {
		if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
			const loadVoices = () => {
				const list = window.speechSynthesis.getVoices();
				if (list.length > 0) {
					this.#cachedWebVoices = list;
				}
			};
			loadVoices();
			window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
		}
	}

	isSpeaking(text: string): boolean {
		return this.speakingText === text.trim();
	}

	#clearTimer() {
		if (this.#fallbackTimer) {
			clearTimeout(this.#fallbackTimer);
			this.#fallbackTimer = null;
		}
	}

	stop(): void {
		this.#currentRequestId++;
		this.#clearTimer();
		this.speakingText = null;

		if (this.#activeAudio) {
			try {
				this.#activeAudio.pause();
				this.#activeAudio.currentTime = 0;
			} catch {
				// Ignore
			}
			this.#activeAudio = null;
		}

		if (Capacitor.isNativePlatform()) {
			ArabicTts.stop().catch(() => {});
		}

		if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
			try {
				if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
					window.speechSynthesis.cancel();
				}
			} catch {
				// Ignore
			}
		}
	}

	speak(rawText: string, customRate?: number): void {
		const text = rawText.trim();
		if (!text) return;

		// Tapping the same speaker button while it's playing toggles it off
		if (this.speakingText === text) {
			this.stop();
			return;
		}

		this.stop();

		const requestId = ++this.#currentRequestId;
		const rate = customRate ?? progress.speechSpeed;
		this.speakingText = text;

		// 1. Primary: Pre-generated studio neural male voice (`ar-SA-HamedNeural`) bundled locally
		const audioHash = AUDIO_MANIFEST[text];
		if (audioHash && typeof Audio !== 'undefined') {
			try {
				const audioUrl = asset(`audio/ar/${audioHash}.mp3` as 'robots.txt');
				const audio = new Audio(audioUrl);
				audio.playbackRate = rate;
				audio.preservesPitch = true;
				this.#activeAudio = audio;

				const finish = () => {
					if (this.#activeAudio === audio) {
						this.#activeAudio = null;
					}
					if (this.#currentRequestId === requestId) {
						this.speakingText = null;
					}
				};

				audio.onended = finish;
				audio.onerror = () => {
					if (this.#activeAudio === audio) {
						this.#activeAudio = null;
					}
					// If the file is missing for any reason, fall back to native/web TTS
					this.#speakDynamicFallback(text, rate, requestId);
				};

				audio.play().catch(() => {
					this.#speakDynamicFallback(text, rate, requestId);
				});
				return;
			} catch {
				// Fall through to dynamic TTS fallback
			}
		}

		this.#speakDynamicFallback(text, rate, requestId);
	}

	#speakDynamicFallback(text: string, rate: number, requestId: number): void {
		if (this.#currentRequestId !== requestId) return;

		// 2. Fallback A: Native Android Capacitor TTS
		if (Capacitor.isNativePlatform()) {
			ArabicTts.speak({
				text,
				rate,
				pitch: 0.92
			})
				.catch(() => {})
				.finally(() => {
					if (this.#currentRequestId === requestId) {
						this.speakingText = null;
					}
				});
			return;
		}

		// 3. Fallback B: Web Speech API
		if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
			try {
				const synth = window.speechSynthesis;
				if (this.#cachedWebVoices.length === 0) {
					this.#cachedWebVoices = synth.getVoices();
				}

				const utterance = new SpeechSynthesisUtterance(text);
				utterance.rate = rate;
				utterance.volume = 1;

				const { voice, isExplicitMale } = findBestWebMaleArabicVoice(this.#cachedWebVoices);
				if (voice) {
					utterance.voice = voice;
					utterance.lang = voice.lang || 'ar';
				} else {
					utterance.lang = 'ar';
				}

				utterance.pitch = isExplicitMale ? 0.95 : 0.88;

				const finish = () => {
					this.#clearTimer();
					if (this.#currentRequestId === requestId) {
						this.speakingText = null;
					}
				};

				utterance.onend = finish;
				utterance.onerror = finish;
				this.#fallbackTimer = setTimeout(finish, Math.max(3000, text.length * 250));

				if (synth.paused) {
					synth.resume();
				}
				synth.speak(utterance);
				return;
			} catch {
				// Fall through
			}
		}

		if (this.#currentRequestId === requestId) {
			this.speakingText = null;
		}
	}
}

export const tts = new TtsManager();
