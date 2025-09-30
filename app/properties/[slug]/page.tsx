import { notFound } from 'next/navigation'
import { getPropertyBySlug } from '@/lib/properties'
import PropertyPageClient from './PropertyPageClient'

interface PropertyPageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  const properties = [
    { slug: 'pine-ridge-lodge' },
    { slug: 'forest-haven' },
  ]
  return properties
}

export async function generateMetadata({ params }: PropertyPageProps) {
  const property = getPropertyBySlug(params.slug)
  
  if (!property) {
    return {
      title: 'Property Not Found',
    }
  }

  return {
    title: `${property.name} - Cabin Retreat`,
    description: property.description,
    openGraph: {
      title: `${property.name} - Cabin Retreat`,
      description: property.description,
      images: [property.image],
    },
  }
}

export default function PropertyPage({ params }: PropertyPageProps) {
  const property = getPropertyBySlug(params.slug)

  if (!property) {
    notFound()
  }

  return <PropertyPageClient property={property} />
}
