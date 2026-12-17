import { INDUSTRIES, TAGS } from '../projects';

export default {
	title: "Kamy's Delights",
	slug: 'kamysdelights',
	client: "Kamy's Delights",
	tags: [TAGS.website],
	industry: INDUSTRIES.facilitymgt,
	link: { label: 'kamysdelights.com', url: 'https://www.kamysdelights.com' },
	summary: `One site for three services, with a different path to a quote for each.`,
	thumb: { type: 'image', src: '/projects/kamysdelights/cover.jpg' },
	splash: {
		type: 'image',
		fill: true,
		alt: `Kamy’s cleaning, laundry and catering homepage`,
		src: '/projects/kamysdelights/homepage.jpg'
	},
	mediaPath: '/projects/kamysdelights/',
	overview: `A facilities manager looking for a cleaning crew and a couple ordering a wedding cake have very different questions. We brought cleaning, laundry and catering together on one homepage, then gave each service its own way to start a WhatsApp conversation.`,
	sections: [
		{
			type: 'paragraph',
			title: `A home or an office?`,
			body: `<p>We split cleaning by type of space. A homeowner can check what a residential clean covers, while an office manager can go straight to commercial cleaning and ask for a quote for their building.</p>`
		},
		{
			type: 'images',
			cols: 1,
			images: [
				{
					src: 'cleaning.jpg',
					alt: `Residential and commercial cleaning cards with photographs and service checklists`
				}
			]
		},
		{
			type: 'paragraph',
			title: `Planning a cake order`,
			body: `<p>A customer ordering for an event needs to know how early to book and what size to ask for. We put lead times, cake types, flavours and sizes together so they can bring those choices to the bakery in their first message.</p>`
		},
		{
			type: 'images',
			cols: 1,
			images: [
				{
					src: 'bakery.jpg',
					alt: `Bakery guide showing cake options, advance notice, flavours and sizes`
				}
			]
		}
	]
};
