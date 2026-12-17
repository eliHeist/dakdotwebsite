import { INDUSTRIES, TAGS } from '../projects';

export default {
	title: 'Mechbrif Auto',
	slug: 'mechbrifauto',
	client: 'Mechbrif Auto Ltd',
	tags: [TAGS.website],
	industry: INDUSTRIES.automotive,
	link: { label: 'mechbrifauto.com', url: 'https://www.mechbrifauto.com' },
	summary: `Online mechanic booking for drivers who know the symptoms but may not know the repair.`,
	thumb: { type: 'image', src: '/projects/mechbrifauto/cover.jpg' },
	splash: {
		type: 'image',
		fill: true,
		alt: `Mechbrif workshop footage above the service booking link`,
		src: '/projects/mechbrifauto/homepage.jpg'
	},
	mediaPath: '/projects/mechbrifauto/',
	overview: `A warning light tells a driver something is wrong. It rarely tells them which service to book. We designed Mechbrif’s website around that uncertainty, from the first explanation of a diagnostic scan to the choice of a garage or mobile visit.`,
	sections: [
		{
			type: 'paragraph',
			title: `What does a diagnostic scan cover?`,
			body: `<p>We put a photograph of the scanner beside the checks a mechanic performs. Drivers can see what the garage will investigate, from engine fault codes to braking systems, and start a booking directly from that explanation.</p>`
		},
		{
			type: 'images',
			cols: 1,
			images: [
				{
					src: 'diagnosis.jpg',
					alt: `Diagnostic equipment, a checklist of vehicle systems and the button to book that service`
				}
			]
		},
		{
			type: 'paragraph',
			title: `Bring the mechanic to the car`,
			body: `<p>Drivers choose between the Namugongo garage and an on-site visit, describe their vehicle and pick a service. Anyone unsure of the fault can request a diagnosis. The garage gets the details it needs to follow up.</p>`
		},
		{
			type: 'images',
			cols: 1,
			images: [
				{
					src: 'booking.jpg',
					alt: `Mechanic booking form with garage and mobile options, vehicle details and a service selector`
				}
			]
		}
	]
};
