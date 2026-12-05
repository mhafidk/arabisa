export type BookId = 'book-1' | 'book-2';

export interface Book {
	id: BookId;
	number: number;
	label: string;
	shortLabel: string;
	title: string;
	subtitle: string;
}

export const books: Book[] = [
	{
		id: 'book-1',
		number: 1,
		label: 'Jilid 1',
		shortLabel: 'Jilid 1',
		title: 'Madinah Arabic Book 1',
		subtitle: 'Dasar kalimat nominal, kata tunjuk, huruf jar, idhafah, dan kata sifat'
	},
	{
		id: 'book-2',
		number: 2,
		label: 'Jilid 2',
		shortLabel: 'Jilid 2',
		title: 'Madinah Arabic Book 2',
		subtitle: 'Kata ganti jamak, jamak berakal & tak berakal, mutsanna, bilangan 1 sampai 10, dan mamnu‘ minash-sharf'
	}
];

export const getBook = (id: BookId): Book => books.find((b) => b.id === id) ?? books[0];
