export interface VisitorInfo {
	title: string;
	detail: string;
}

export const arrivalOptions: VisitorInfo[] = [
	{
		title: 'By air',
		detail:
			'Laoag International Airport serves the province. Airline service and schedules can change, so confirm a flight for your dates and arrange onward transport before booking.',
	},
	{
		title: 'By road',
		detail:
			'Plan for a long-distance coach journey to Laoag from your starting city. Confirm the operator, departure terminal, ticket, and current timetable directly before travel.',
	},
	{
		title: 'Around Laoag and Paoay',
		detail:
			'Laoag and Paoay are connected by road. Check local transport options, operating times, and fares on arrival or with a trusted operator; do not assume late-night service.',
	},
];

export const planningTips: VisitorInfo[] = [
	{
		title: 'Generally drier months',
		detail:
			'November through April is a broad planning window for outdoor sightseeing in northern Luzon. Weather varies year to year, so check the PAGASA forecast and local advisories close to your trip.',
	},
	{
		title: 'Confirm seasonal schedules',
		detail:
			'Festival dates, opening hours, transport schedules, and access conditions can change. Confirm each detail with the responsible office or operator before setting your itinerary.',
	},
];

export const tourismDeskNotice = {
	name: 'Local tourism office',
	hours: 'Current public office hours have not been independently verified.',
	detail:
		'Please confirm current hours and contact details through the official provincial or city government channels before visiting. This guide intentionally does not guess at office hours or list an unverified phone number.',
};

export const festivalEtiquette: VisitorInfo[] = [
	{
		title: 'Respect worship and ceremony',
		detail:
			'Churches and community ceremonies may be active during public events. Follow posted guidance, keep noise low, and do not enter restricted areas.',
	},
	{
		title: 'Ask before photographing people',
		detail:
			'Request permission before close-up photos or recordings, especially of children, performers, and people taking part in a religious or private moment.',
	},
	{
		title: 'Follow stewards and keep routes clear',
		detail:
			'Use designated viewing areas and follow event staff. Keep processional routes, church entrances, and accessible paths open.',
	},
	{
		title: 'Leave heritage places as you found them',
		detail:
			'Do not touch historic objects or ceremonial items unless invited. Use waste bins and support local vendors respectfully.',
	},
];
