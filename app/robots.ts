import { MetadataRoute } from 'next'
import { SITE_CONSTANTS } from '@/data/constants'

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${SITE_CONSTANTS.url}/sitemap.xml` }
}
