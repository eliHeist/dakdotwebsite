import { INDUSTRIES, TAGS } from '../projects';

const mediaPath = '/projects/garagebaker/';

export default {
	title: 'Garagebaker',
	slug: 'garagebaker',
	year: 2026,
	industry: INDUSTRIES.automotive,
	tags: [TAGS.webapp, TAGS.logo, { name: '3D' }, { name: 'Video' }],
	summary:
		'A workshop management app that connects a number plate at the gate to the work on the garage floor and the payment at the counter.',
	mediaPath,
	thumb: { type: 'image', src: mediaPath + 'cover.jpg' },
	splash: {
		type: 'image',
		src: mediaPath + 'dashboard.jpg',
		alt: 'Garagebaker’s daily dashboard showing open jobs, unfinished tasks, outstanding invoices and cash flow'
	},
	overview:
		'A driver brings a car back to the garage. The receptionist wants to know what happened on its last visit. The mechanic needs today’s instructions. The cashier needs to know which work to bill. We built Garagebaker around the one detail all three can see before the driver steps out of the car — its number plate.',
	sections: [
		{
			type: 'paragraph',
			title: 'A familiar plate at the gate',
			body: '<p>Take the Toyota Prado in our demo workshop. A receptionist points a phone at UCF 129D. Garagebaker reads the plate on the device and asks the receptionist to choose if it finds several possible matches. The photo stays on the phone.</p><p>The same search accepts a typed plate with or without spaces. The receptionist can check earlier repairs and open jobs before starting another visit. If the plate is missing, the chassis number offers a second way in.</p>'
		},
		{
			type: 'images-sm',
			cols: 2,
			images: [
				{
					src: 'quick.jpg',
					alt: 'Quick job lookup with UCF 129D entered and options to scan or choose a photo'
				},
				{
					src: 'car.jpg',
					alt: 'The matching Prado record with two repair visits and links to job cards'
				}
			]
		},
		{
			type: 'paragraph',
			title: 'One car, two mechanics',
			body: '<p>Peter runs the diagnostic scan. Ronald replaces the parts. Both tasks belong to the Prado’s job card, but each mechanic can start, pause and finish their own work independently.</p><p>A supervisor can see the whole team’s board, drag work between stages and reassign tasks from a card. Completed work drops off the board and stays in the list for the next time someone asks what happened.</p>'
		},
		{
			type: 'images',
			cols: 1,
			images: [
				{
					src: 'tasks.jpg',
					alt: 'Dark mode workshop board with pending, in-progress and paused tasks grouped by stage'
				}
			]
		},
		{
			type: 'paragraph',
			title: 'What did the driver pay for?',
			body: '<p>On an earlier visit, the Prado needed a wheel alignment, brake pads and a clutch kit. The invoice shows those items. The receipt links the UGX 1,144,600 mobile money payment to that invoice, the customer and the vehicle. The remaining balance is zero.</p><p>That link matters when a mistake happens. If someone enters the wrong amount for a partial payment, a finance manager can void the entry with a reason. Garagebaker keeps the original entry, posts a reversal and updates the balance.</p>'
		},
		{
			type: 'images-sm',
			cols: 2,
			images: [
				{
					src: 'invoice.jpg',
					alt: 'Paid invoice INV261900110 listing labour and replacement parts'
				},
				{
					src: 'receipt.jpg',
					alt: 'Mobile money receipt for UGX 1,144,600 against the same invoice with zero outstanding'
				}
			]
		},
		{
			type: 'paragraph',
			title: 'Keeping the workshop’s memory',
			body: '<p>Older records held several versions of the same plate. We built an importer that recognises spacing differences, links duplicate vehicles and produces a report staff can check before committing the import.</p><p>We also kept historical payments out of the new cash ledger. Staff can look up a settled invoice from an earlier visit without counting that money again in today’s takings.</p>'
		},
		{
			type: 'film',
			title: 'From browser tab to workshop floor',
			body: 'We drew the G around the pitch of a garage roof and used a lime crossbar to keep it recognisable at favicon size. In the launch film, that same outline becomes a solid badge. The camera moves through a 3D workshop before following the Prado from intake to payment.',
			src: 'tour.mp4',
			webm: 'tour.webm',
			poster: 'poster.jpg',
			captions: 'tour.vtt'
		}
	]
};
