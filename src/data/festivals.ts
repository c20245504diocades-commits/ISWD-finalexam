export interface Festival {
	id: string;
	name: string;
	period: string;
	description: string;
}

export const festivals: Festival[] = [
	{
		id: 'baragatan',
		name: 'Baragatan sa Palawan',
		period: 'Usually June · Dates vary',
		description:
			'A province-wide gathering of Palawan communities sharing local culture, crafts, food, and community pride.',
	},
	{
		id: 'balayong',
		name: 'Balayong Festival',
		period: 'Usually March · Check the city calendar',
		description:
			'A city celebration named for the Palawan cherry blossom tree and associated with Puerto Princesa’s foundation day.',
	},
	{
		id: 'subaraw',
		name: 'Subaraw Festival',
		period: 'Usually November · Dates vary',
		description:
			'A celebration of the Puerto Princesa Underground River and the natural heritage of the city.',
	},
	{
		id: 'foundation-day',
		name: 'Puerto Princesa Foundation Day',
		period: 'March 4 · Annual city observance',
		description:
			'The city marks its foundation date with civic and community activities announced in the yearly calendar.',
	},
];
