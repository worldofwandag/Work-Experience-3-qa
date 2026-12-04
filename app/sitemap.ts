import type { MetadataRoute } from 'next'
import { getGuides } from '@/lib/calico-api'

const baseURL = process.env.SITE_URL ?? 'http://localhost:3000'


export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const guides = await getGuides();

    const guideEntries = guides.map((guide) => ({
        url: `${baseURL}/playbook/${guide.slug}`,
        lastModified: guide.publishedAt,
    }))

  return [
    {
      url: baseURL,
    },
    {
      url: `${baseURL}/playbook`,
    },
    {
      url: `${baseURL}/features`,
    },
    {
      url: `${baseURL}/pricing`,
    },
    {
      url: `${baseURL}/about`,
    },
    {
      url: `${baseURL}/contact`,
    },   
    ...guideEntries
  ]
}