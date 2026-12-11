export interface Festival {
	id: string;
	name: string;
	period: string;
	description: string;
	image?: string;
	imageAlt?: string;
	imageLayout?: 'poster';
}

export const festivals: Festival[] = [
	{
		id: 'baragatan',
		name: 'Baragatan sa Palawan',
		period: 'Usually June · Dates vary',
		description:
			'A province-wide gathering of Palawan communities sharing local culture, crafts, food, and community pride.',
		image: '/images/baragatan-festival.jpg',
	},
	{
		id: 'balayong',
		name: 'Balayong Festival',
		period: 'Usually March · Check the city calendar',
		description:
			'A city celebration named for the Palawan cherry blossom tree and associated with Puerto Princesa’s foundation day.',
		image: '/images/balayong-festival.jpg',
		imageAlt: 'Balayong Festival celebration in Puerto Princesa',
	},
	{
		id: 'subaraw',
		name: 'Subaraw Festival',
		period: 'Usually November · Dates vary',
		description:
			'A celebration of the Puerto Princesa Underground River and the natural heritage of the city.',
		image: '/images/subaraw-festival.jpg',
		imageAlt: 'Subaraw Biodiversity Festival poster for the Puerto Princesa Underground River',
		imageLayout: 'poster',
	},
	{
		id: 'foundation-day',
		name: 'Puerto Princesa Foundation Day',
		period: 'March 4 · Annual city observance',
		description:
			'The city marks its foundation date with civic and community activities announced in the yearly calendar.',
		image: '/images/puerto-princesa-baywalk.webp',
		imageAlt: 'Puerto Princesa Baywalk park and city landmark sign',
	},
];
