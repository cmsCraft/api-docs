import { generateStaticParamsFor } from 'nextra/pages'

export const dynamic = 'force-static' // required by output: 'export'

// Same list the catch-all route pre-renders, so the sitemap holds exactly the exported pages (reference included).
export default async function sitemap() {
	const params = await generateStaticParamsFor('mdxPath')()
	return params.map(({ mdxPath = [] }) => ({
		url: `https://docs.cms-craft.com/${mdxPath.join('/')}`.replace(/\/$/, '')
	}))
}
