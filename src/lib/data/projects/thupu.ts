import { INDUSTRIES, TAGS } from '../projects';

export default {
	title: 'Thupu concept',
	slug: 'thupu',
	tags: [TAGS.packagedesign, TAGS.content, { name: '3D' }, { name: 'Video' }],
	industry: INDUSTRIES.foodandbeverages,
	thumb: {
		type: 'image',
		src: '/projects/thupu/thumb.webp'
	},
	splash: {
		type: 'image',
		fill: false,
		src: '/projects/thupu/splash.webp'
	},
	mediaPath: '/projects/thupu/',
	summary:
		'Thupu is an existing cooking oil. Dakdot created this independent branding concept for portfolio use. The packaging and films shown here are unofficial. No affiliation, sponsorship or endorsement by the brand owner is implied.',
	overview:
		'We explored how a red wordmark and a yellow pouch could carry from a shelf display into a cooking film. The Thupu name and existing trademarks belong to their respective owners. Any product claims in the mockups are illustrative.',
	sections: [
		{
			type: 'images',
			title: 'Two versions of the reveal',
			cols: 2,
			images: [
				{
					src: 'valley.webp',
					alt: 'A concept pouch in a mountain valley framed by yellow flowers.'
				},
				{ src: 'flowers.webp', alt: 'An alternate scene with butterflies above the pouch.' }
			]
		},
		{
			type: 'film',
			title: 'From the valley to the pan',
			body: 'The pouch rises through a field of yellow flowers. A cut to an overhead food shot brings the same red lettering and yellow pack into the kitchen. Silent excerpt.',
			src: 'concept.mp4',
			poster: 'concept.webp',
			silent: true
		},
		{
			type: 'film',
			title: 'A three-second cut',
			body: 'A window of sizzling food fills the yellow background. The pouch and the “Taste the love” line slide into opposite corners. Silent excerpt.',
			src: 'cooking.mp4',
			poster: 'cooking.webp',
			silent: true
		},
		{
			type: 'film',
			title: 'Existing pack and proposed design',
			body: 'The upper panels label the reference pack “Current” and our proposal “Idea”. The comparison reflects the reference used during the study. The proposed pack was never the official branding. Silent excerpt.',
			src: 'comparison.mp4',
			poster: 'comparison.webp',
			silent: true
		},
		{
			type: 'images',
			title: 'At the table',
			cols: 1,
			images: [
				{ src: 'table.webp', alt: 'Thupu concept pack beside a skillet of eggs in tomato sauce.' }
			]
		},
		{
			type: 'images',
			title: 'Taste the love',
			cols: 1,
			images: [
				{
					src: 'campaign.webp',
					alt: 'Concept campaign artwork with a pan of food and the proposed Thupu packaging.'
				}
			]
		},
		{
			type: 'images',
			cols: 3,
			fit: false,
			images: ['3.webp', '4.webp', '5.webp']
		},
		{
			type: 'images',
			cols: 2,
			images: ['1.webp', '2.webp']
		},
		{
			type: 'images',
			cols: 2,
			images: ['6.webp', '7.webp']
		},
		{
			type: 'images',
			cols: 1,
			images: ['8.webp', '9.webp']
		}
	]
};
