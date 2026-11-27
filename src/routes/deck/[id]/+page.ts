import { error } from '@sveltejs/kit';
import { getAllUniqueCards, getDeck, type Deck } from '#lib/data/decks.ts';
import type { PageLoad } from './$types';

const STARRED_DECK_ID = 'starred';

export const load: PageLoad = ({ params }) => {
	if (params.id === STARRED_DECK_ID) {
		const starredDeck: Deck = {
			id: STARRED_DECK_ID,
			group: 'topic',
			title: 'Kosakata Disimpan',
			titleAr: 'الْمُفْرَدَاتُ الْمَحْفُوظَةُ',
			description: 'Kumpulan kata-kata sulit atau favorit yang kamu tandai untuk diulang',
			cards: getAllUniqueCards()
		};
		return { deck: starredDeck, isStarredDeck: true };
	}

	const deck = getDeck(params.id);
	if (!deck) error(404, 'Dek tidak ditemukan');
	return { deck, isStarredDeck: false };
};
