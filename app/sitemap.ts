import { MetadataRoute } from 'next'
import { caseStudies } from '@/data/case-studies'
import { SITE_CONSTANTS } from '@/data/constants'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', ...caseStudies.map(({ slug }) => `/case-studies/${slug}`)].map((path) => ({ url: SITE_CONSTANTS.url + path }))
}
