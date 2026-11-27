/**
 * Keeps punctuation in the right place when Arabic words sit inside
 * left-to-right Indonesian text.
 *
 * The Unicode BiDi algorithm treats punctuation between (or after) Arabic
 * runs as RTL, so `Idhafah (مُضَافٌ إِلَيْهِ)` renders as `Idhafah )مُضَافٌ إِلَيْهِ(`
 * and `ذَلِكَ & تِلْكَ` swaps its two words. A Left-to-Right Mark (U+200E)
 * right after the Arabic run anchors the following punctuation to LTR.
 * Multi-word Arabic phrases separated only by spaces are left untouched.
 */
const ARABIC_BEFORE_PUNCT =
	/([\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF])(?=\s*[)\],.:;/&\-])/g;

export function ltr(text: string): string {
	return text.replace(ARABIC_BEFORE_PUNCT, '$1\u200E');
}
