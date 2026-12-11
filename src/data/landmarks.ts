export interface Landmark {
	id: string;
	name: string;
	category: string;
	description: string;
}

export const landmarks: Landmark[] = [
	{
		id: 'underground-river',
		name: 'Puerto Princesa Underground River',
		category: 'Natural heritage · UNESCO World Heritage Site',
		description:
			'A protected mountain-to-sea landscape with an 8.2 km underground river and a 4.3 km navigable section.',
	},
	{
		id: 'plaza-cuartel',
		name: 'Plaza Cuartel',
		category: 'History · City center',
		description:
			'A memorial park that remembers the Palawan Massacre of 1944. Visit quietly and take time to read its markers.',
	},
	{
		id: 'cathedral',
		name: 'Immaculate Conception Cathedral',
		category: 'Living heritage · Faith and community',
		description:
			'A blue-and-white landmark in the city center, close to Plaza Cuartel and the waterfront.',
	},
	{
		id: 'baywalk',
		name: 'Puerto Princesa Baywalk',
		category: 'Public space · Waterfront',
		description:
			'A seafront promenade where residents and visitors gather for a walk and views across the water.',
	},
	{
		id: 'iwahig-firefly-watching',
		name: 'Iwahig Firefly Watching',
		category: 'Community ecotourism · Iwahig River',
		description:
			'A community-led evening river experience to observe fireflies in their natural habitat.',
	},
	{
		id: 'ugong-rock',
		name: 'Ugong Rock',
		category: 'Nature · Karst landscape',
		description:
			'A limestone formation in Barangay Tagabinet with guided activities and views of the surrounding landscape.',
	},
];
