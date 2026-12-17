import { INDUSTRIES, TAGS } from '../projects';

export default {
	title: 'Enchen Creative Hub',
	slug: 'enchencreative',
	client: 'Enchen Creative Hub',
	tags: [TAGS.website],
	industry: INDUSTRIES.architecture,
	link: { label: 'enchencreative.com', url: 'https://enchencreative.com' },
	summary: `A portfolio that helps clients shortlist a design studio by exploring spaces like their own.`,
	thumb: { type: 'image', src: '/projects/enchencreative/cover.jpg' },
	splash: {
		type: 'image',
		fill: true,
		alt: `Enchen’s homepage featuring the Wilken Telecom offices`,
		src: '/projects/enchencreative/homepage.jpg'
	},
	mediaPath: '/projects/enchencreative/',
	overview: `Enchen Creative Hub designs and fits out interiors in Kampala. A prospective client needs to see how the studio would handle their kind of space. We built the homepage around a slideshow of featured work, with a direct link from each photograph to the project behind it.`,
	sections: [
		{
			type: 'paragraph',
			title: `Find a comparable project`,
			body: `<p>A bank planning a new branch and a family planning a home need different examples. We gave visitors corporate, residential and commercial filters so they can narrow the portfolio without opening every project.</p>`
		},
		{
			type: 'images',
			cols: 1,
			images: [
				{
					src: 'portfolio.jpg',
					alt: `Enchen’s portfolio grid with filters for corporate, residential and commercial interiors`
				}
			]
		},
		{
			type: 'paragraph',
			title: `Show the thinking behind the space`,
			body: `<p>For the Wilken Telecom offices, the brief called for a workplace that also expressed the company’s identity. We paired the brief with views of the branded reception and meeting areas, then carried the story through Enchen’s approach and the outcome.</p>`
		},
		{
			type: 'images',
			cols: 1,
			images: [
				{
					src: 'wilken.jpg',
					alt: `The Wilken Telecom project brief and office interior on Enchen’s site`
				}
			]
		}
	]
};
