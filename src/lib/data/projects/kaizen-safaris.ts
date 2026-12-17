import { INDUSTRIES, TAGS } from '../projects';

export default {
	title: 'Kaizen Safaris',
	slug: 'kaizen-safaris',
	client: 'Kaizen Safaris',
	tags: [TAGS.website, TAGS.webapp],
	industry: INDUSTRIES.travel,
	link: { label: 'kaizen-safaris.com', url: 'https://kaizen-safaris.com' },
	summary: `A safari booking system that lets travellers compare departure dates, check seats and reserve before they pay.`,
	thumb: { type: 'image', src: '/projects/kaizen-safaris/cover.jpg' },
	splash: {
		type: 'image',
		fill: true,
		alt: `Kaizen’s safari homepage featuring a lion and tour links`,
		src: '/projects/kaizen-safaris/homepage.jpg'
	},
	mediaPath: '/projects/kaizen-safaris/',
	overview: `For a group safari, choosing the itinerary is only half the decision. Travellers also need to know whether the trip will run and what their group will pay. We built those answers into the booking process and gave Kaizen’s team control over departures and pricing.`,
	sections: [
		{
			type: 'paragraph',
			title: `Which trips are going ahead?`,
			body: `<p>We grouped departures by month and put the price, remaining seats and guaranteed departures beside each date. A traveller with a fixed holiday window can compare trips and start a reservation from the same row.</p>`
		},
		{
			type: 'images',
			cols: 1,
			images: [
				{
					src: 'departures.jpg',
					alt: `Kaizen’s departure calendar with seat counts, guaranteed trips and prices in Ugandan shillings`
				}
			]
		},
		{
			type: 'paragraph',
			title: `A seat before a payment`,
			body: `<p>The reservation form keeps the trip, dates and group total in view while travellers enter their details. They can switch between shillings and dollars. Kaizen confirms the reservation and sends payment instructions separately.</p>`
		},
		{
			type: 'images',
			cols: 1,
			images: [
				{
					src: 'reservation.jpg',
					alt: `Seat reservation form beside the selected safari, travel dates and total price`
				}
			]
		}
	]
};
