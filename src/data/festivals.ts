export interface Festival {
	slug: string;
	name: string;
	location: string;
	when: string;
	description: string;
}

export const festivals: Festival[] = [
	{
		slug: 'pamulinawen-festival',
		name: 'Pamulinawen Festival',
		location: 'Laoag City',
		when: 'February',
		description:
			'A city-wide celebration of Laoag’s patron saint and Ilocano culture, with street dancing, music, and community events.',
	},
	{
		slug: 'guling-guling-festival',
		name: 'Guling-Guling Festival',
		location: 'Paoay',
		when: 'Shrove Tuesday',
		description:
			'A pre-Lenten tradition in which neighbors gather for food, music, and the symbolic marking of one another with rice flour.',
	},
	{
		slug: 'tan-ok-festival',
		name: 'Tan-ok ni Ilocano Festival',
		location: 'Ilocos Norte',
		when: 'February',
		description:
			'A provincial gathering of town contingents sharing Ilocano history, local stories, and traditional performance.',
	},
	{
		slug: 'batac-empanada-festival',
		name: 'Batac Empanada Festival',
		location: 'Batac City',
		when: 'June',
		description:
			'A lively tribute to Batac’s signature orange empanada and the food traditions that bring its community together.',
	},
];
