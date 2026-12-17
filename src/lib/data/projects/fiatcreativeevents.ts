import { INDUSTRIES, TAGS } from '../projects';

export default {
	title: 'FIAT Creative Events',
	slug: 'fiatcreativeevents',
	client: 'FIAT Creative Events Company Limited',
	tags: [TAGS.website],
	industry: INDUSTRIES.events,
	link: { label: 'fiatcreativeevents.com', url: 'https://www.fiatcreativeevents.com' },
	summary: `An event portfolio that shows organisers what FIAT can produce, from the stage set to the live broadcast.`,
	thumb: { type: 'image', src: '/projects/fiatcreativeevents/cover.jpg' },
	splash: {
		type: 'image',
		fill: true,
		alt: `FIAT’s conference stage with links to services and enquiries`,
		src: '/projects/fiatcreativeevents/homepage.jpg'
	},
	mediaPath: '/projects/fiatcreativeevents/',
	overview: `FIAT grew from branding physical spaces into producing entire events. A single stage photograph can show the design, but it leaves a buyer wondering who handles the sound, lighting and logistics. We built a service guide around the decisions an event organiser has to make.`,
	sections: [
		{
			type: 'paragraph',
			title: `Start with the event or the production brief`,
			body: `<p>An organiser planning a conference can start with corporate events. A team that already has a concept can jump straight to production. Four links across the services page give both buyers a direct route to the expertise they need.</p>`
		},
		{
			type: 'images',
			cols: 1,
			images: [
				{
					src: 'disciplines.jpg',
					alt: `FIAT’s service navigation and corporate events section with conference production examples`
				}
			]
		},
		{
			type: 'paragraph',
			title: `Make it easy to check availability`,
			body: `<p>An organiser working to a fixed date may want to call immediately. Someone circulating a tender needs an email address. The “Talk to us” button brings both to a single panel with the studio location and Kampala business hours.</p>`
		},
		{
			type: 'images',
			cols: 1,
			images: [
				{
					src: 'contact.jpg',
					alt: `FIAT contact panel with phone, email, studio location and working hours`
				}
			]
		}
	]
};
