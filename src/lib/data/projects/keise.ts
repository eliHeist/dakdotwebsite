export default {
	title: 'Keise',
	slug: 'keise',
	industry: { name: 'Beauty' },
	tags: [{ name: 'Content' }, { name: 'Animation' }],
	summary: 'Three lip gloss portraits and a motion piece for Keise.',
	mediaPath: '/projects/keise/',
	thumb: { type: 'image', src: '/projects/keise/cover.webp' },
	overview:
		'The shine of a gloss is easiest to see in the small highlights along the lip. We cropped each portrait close enough to show those reflections, then placed the tube at the right edge so the shade and its finish could be read together.',
	sections: [
		{
			type: 'images',
			title: 'Three shades, one layout',
			cols: 3,
			images: [
				{
					src: 'berry.webp',
					alt: 'Berry gloss against a blue background with a matching pink tube.'
				},
				{
					src: 'brown.webp',
					alt: 'Deep brown gloss paired with a dark tube against warm shadows.'
				},
				{ src: 'nude.webp', alt: 'A neutral gloss and peach tube beside a close-up of the lips.' }
			]
		},
		{
			type: 'paragraph',
			title: 'From square to landscape',
			body: 'In the wider artwork, the smile sits on the right and the blue background extends across the left. That space lets “Kiss Kiss Keise” take up two lines without covering the product.'
		},
		{
			type: 'images',
			title: 'Kiss Kiss Keise',
			cols: 1,
			images: [
				{
					src: 'cover.webp',
					alt: 'Blue landscape banner with the Keise headline opposite a smile and gloss tube.'
				}
			]
		},
		{
			type: 'film',
			title: 'The shades in motion',
			body: 'The tubes turn against a field of orange before the frame splits into a portrait and a product shot. Chocolate brown gives way to strawberry pink as the shade changes. Silent excerpt.',
			src: 'gloss.mp4',
			poster: 'gloss.webp',
			silent: true
		}
	]
};
