export interface Festival {
	slug: string;
	name: string;
	location: string;
	when: string;
	description: string;
	image?: string;
	imageAlt?: string;
	photoCredit?: string;
	photoSource?: string;
	photoLicense?: string;
	photoLicenseUrl?: string;
}

export const festivalHero = {
	image: '/images/pamulinawen-parade.jpg',
	imageAlt: 'Pamulinawen Festival dancers in traditional Ilocano dress during a Laoag street parade',
	photoCredit: 'Cloverfly09',
	photoSource: 'https://commons.wikimedia.org/wiki/File:Grade_school_folks.jpg',
	photoLicense: 'CC BY-SA 4.0',
	photoLicenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
};

export const festivals: Festival[] = [
	{
		slug: 'pamulinawen-festival',
		name: 'Pamulinawen Festival',
		location: 'Laoag City',
		when: 'February',
		description:
			'A city-wide celebration of Laoag’s patron saint and Ilocano culture, with street dancing, music, and community events.',
		image: '/images/pamulinawen-dance.jpg',
		imageAlt: 'Dancers performing in traditional costume during the Pamulinawen Festival',
		photoCredit: 'Cloverfly09',
		photoSource: 'https://commons.wikimedia.org/wiki/File:Traditional_dance_during_pamulinawen.jpg',
		photoLicense: 'CC BY-SA 4.0',
		photoLicenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
	},
	{
		slug: 'guling-guling-festival',
		name: 'Guling-Guling Festival',
		location: 'Paoay',
		when: 'Shrove Tuesday',
		description:
			'A pre-Lenten tradition in which neighbors gather for food, music, and the symbolic marking of one another with rice flour.',
		image: '/images/guling-guling-illustration.svg',
		imageAlt: 'Original illustration inspired by Guling-Guling rice-flour marking traditions',
	},
	{
		slug: 'tan-ok-festival',
		name: 'Tan-ok ni Ilocano Festival',
		location: 'Ilocos Norte',
		when: 'February',
		description:
			'A provincial gathering of town contingents sharing Ilocano history, local stories, and traditional performance.',
		image: '/images/tan-ok-illustration.svg',
		imageAlt: 'Original illustration inspired by Ilocano festival dance and performance',
	},
	{
		slug: 'batac-empanada-festival',
		name: 'Batac Empanada Festival',
		location: 'Batac City',
		when: 'June',
		description:
			'A lively tribute to Batac’s signature orange empanada and the food traditions that bring its community together.',
		image: '/images/empanada-festival-illustration.svg',
		imageAlt: 'Original illustration of Batac-style empanada with local leaves and spices',
	},
];
