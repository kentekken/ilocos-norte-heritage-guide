export interface Landmark {
	slug: string;
	name: string;
	location: string;
	category: string;
	description: string;
	image: string;
	imageAlt: string;
	photoCredit: string;
	photoSource: string;
	photoLicense: string;
	photoLicenseUrl: string;
}

export const homeHeroPhoto = {
	image: '/images/la-paz-dunes-marker.jpg',
	imageAlt: 'Golden grass-covered dunes meet the sea at La Paz, Laoag',
	photoCredit: 'Patrickroque01',
	photoSource:
		'https://commons.wikimedia.org/wiki/File:Laoag_Sand_Dunes_branch_marker_(La_Paz,_Laoag,_Ilocos_Norte;_11-17-2022).jpg',
	photoLicense: 'CC BY-SA 4.0',
	photoLicenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
};

export const landmarks: Landmark[] = [
	{
		slug: 'paoay-church',
		name: 'Paoay Church',
		location: 'Paoay',
		category: 'UNESCO World Heritage',
		description:
			'The Church of San Agustin is famed for its massive buttresses and distinctive Earthquake Baroque architecture.',
		image: '/images/paoay-church.jpg',
		imageAlt: 'Paoay Church and its separate bell tower beneath a bright blue sky',
		photoCredit: 'Luzviminda7641',
		photoSource: 'https://commons.wikimedia.org/wiki/File:Paoay_Church,_Ilocos_Norte,_2019.jpg',
		photoLicense: 'CC0',
		photoLicenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
	},
	{
		slug: 'sinking-bell-tower',
		name: 'Sinking Bell Tower',
		location: 'Laoag City',
		category: 'Historic landmark',
		description:
			'The freestanding bell tower of St. William’s Cathedral is known for gradually settling into the soft ground.',
		image: '/images/sinking-bell-tower.jpg',
		imageAlt: 'The historic Sinking Bell Tower rising above Laoag City',
		photoCredit: 'Ralff Nestor Nacor',
		photoSource:
			'https://commons.wikimedia.org/wiki/File:Sinking_Bell_Tower,_Laoag,_Ilocos_Norte,_Apr_2025.jpg',
		photoLicense: 'CC BY-SA 4.0',
		photoLicenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
	},
	{
		slug: 'malacanang-of-the-north',
		name: 'Malacañang of the North',
		location: 'Paoay',
		category: 'Heritage house',
		description:
			'A lakeside mansion turned museum, offering a glimpse of presidential-era history and local life.',
		image: '/images/malacanang-north.jpg',
		imageAlt: 'Malacañang of the North overlooking Paoay Lake',
		photoCredit: 'Ralff Nestor Nacor',
		photoSource:
			'https://commons.wikimedia.org/wiki/File:Malaca%C3%B1ang_of_the_North,_Paoay,_Ilocos_Norte,_Apr_2025_(3).jpg',
		photoLicense: 'CC BY-SA 4.0',
		photoLicenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
	},
	{
		slug: 'la-paz-sand-dunes',
		name: 'La Paz Sand Dunes',
		location: 'Laoag City',
		category: 'Natural landscape',
		description:
			'Coastal dunes and open sea create a striking landscape shaped by wind, sand, and the long northern shoreline.',
		image: '/images/la-paz-dunes-path.jpg',
		imageAlt: 'Wind-shaped paths crossing the golden La Paz Sand Dunes',
		photoCredit: 'Patrickroque01',
		photoSource:
			'https://commons.wikimedia.org/wiki/File:Laoag_Sand_Dunes_pathway_with_post_(La_Paz,_Laoag,_Ilocos_Norte;_11-17-2022).jpg',
		photoLicense: 'CC BY-SA 4.0',
		photoLicenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
	},
	{
		slug: 'cape-bojeador-lighthouse',
		name: 'Cape Bojeador Lighthouse',
		location: 'Burgos',
		category: 'Historic lighthouse',
		description:
			'Built in 1892, this hilltop lighthouse looks out over the coast and the waters of the Babuyan Channel.',
		image: '/images/cape-bojeador-lighthouse.jpg',
		imageAlt: 'Cape Bojeador Lighthouse on its green hill above the coast',
		photoCredit: 'Ma. Isabel Sheila Solidum',
		photoSource:
			'https://commons.wikimedia.org/wiki/File:Cape_Bojeador_Lighthouse,_Burgos,_Ilocos_Norte.JPG',
		photoLicense: 'CC BY-SA 3.0',
		photoLicenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
	},
	{
		slug: 'bangui-windmills',
		name: 'Bangui Windmills',
		location: 'Bangui',
		category: 'Coastal landmark',
		description:
			'A line of wind turbines follows the curve of Bangui Bay, set against the province’s open northern coast.',
		image: '/images/bangui-windmills.jpg',
		imageAlt: 'Wind turbines along the coast of Bangui Bay',
		photoCredit: 'Obra19',
		photoSource: 'https://commons.wikimedia.org/wiki/File:BANGUI_WINDMILL,ILOCOS_NORTE_2.jpg',
		photoLicense: 'CC BY-SA 3.0',
		photoLicenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
	},
];
