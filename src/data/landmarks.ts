export interface Landmark {
	slug: string;
	name: string;
	location: string;
	category: string;
	description: string;
	art: 'church' | 'lighthouse' | 'shrine' | 'palace' | 'windmills' | 'dunes';
}

export const landmarks: Landmark[] = [
	{
		slug: 'paoay-church',
		name: 'Paoay Church',
		location: 'Paoay',
		category: 'UNESCO World Heritage',
		description:
			'The Church of San Agustin is famed for its massive buttresses and distinctive Earthquake Baroque architecture.',
		art: 'church',
	},
	{
		slug: 'cape-bojeador-lighthouse',
		name: 'Cape Bojeador Lighthouse',
		location: 'Burgos',
		category: 'Historic lighthouse',
		description:
			'Built in 1892, this hilltop lighthouse looks out over the coast and the waters of the Babuyan Channel.',
		art: 'lighthouse',
	},
	{
		slug: 'juan-luna-shrine',
		name: 'Juan Luna Shrine',
		location: 'Badoc',
		category: 'Historic home',
		description:
			'A museum in the restored birthplace of Filipino painter and revolutionary Juan Luna.',
		art: 'shrine',
	},
	{
		slug: 'malacanang-of-the-north',
		name: 'Malacañang of the North',
		location: 'Paoay',
		category: 'Heritage house',
		description:
			'A lakeside mansion turned museum, offering a glimpse of presidential-era history and local life.',
		art: 'palace',
	},
	{
		slug: 'bangui-windmills',
		name: 'Bangui Windmills',
		location: 'Bangui',
		category: 'Coastal landmark',
		description:
			'A line of wind turbines follows the curve of Bangui Bay, set against the province’s open northern coast.',
		art: 'windmills',
	},
	{
		slug: 'paoay-sand-dunes',
		name: 'Paoay Sand Dunes',
		location: 'Paoay',
		category: 'Natural landscape',
		description:
			'Rolling coastal dunes meet the South China Sea in a striking landscape shaped by wind and water.',
		art: 'dunes',
	},
];
