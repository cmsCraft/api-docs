export const dynamic = 'force-static' // required by output: 'export'

export default function robots() {
	return {
		rules: { userAgent: '*', allow: '/' },
		sitemap: 'https://docs.cms-craft.com/sitemap.xml'
	}
}
