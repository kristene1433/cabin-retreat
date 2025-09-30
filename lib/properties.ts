export interface Property {
  id: string
  name: string
  slug: string
  image: string
  alt: string
  available: boolean
  tag?: string
  description: string
  bedrooms: number
  bathrooms: number
  sqft: number
  address: string
  city: string
  state: string
  zip: string
  amenities: string[]
  pricePerNight: number
  images: string[]
  features: {
    title: string
    description: string
  }[]
}

export const properties: Property[] = [
  {
    id: '1',
    name: 'Pine Ridge Lodge',
    slug: 'pine-ridge-lodge',
    image: '/images/pine-ridge-lodge-1.jpg',
    alt: 'Pine Ridge Lodge',
    available: true,
    description: 'A stunning mountain retreat nestled among towering pines with breathtaking views and modern amenities.',
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1800,
    address: '1234 Pine Ridge Road',
    city: 'Aspen',
    state: 'CO',
    zip: '81611',
    amenities: [
      'WiFi',
      'Hot Tub',
      'Fireplace',
      'Full Kitchen',
      'Mountain Views',
      'Hiking Trails',
      'Parking',
      'Pet Friendly'
    ],
    pricePerNight: 299,
    images: [
      '/images/pine-ridge-lodge-1.jpg',
      '/images/pine-ridge-lodge-2.jpg',
      '/images/forest-haven-1.jpg',
      '/images/hero-mountain.jpg'
    ],
    features: [
      {
        title: 'Mountain Views',
        description: 'Panoramic views of the Rocky Mountains from every window'
      },
      {
        title: 'Modern Amenities',
        description: 'Fully equipped kitchen, WiFi, and smart TV'
      },
      {
        title: 'Outdoor Living',
        description: 'Private deck with hot tub and fire pit'
      }
    ]
  },
  {
    id: '2',
    name: 'Forest Haven',
    slug: 'forest-haven',
    image: '/images/forest-haven-1.jpg',
    alt: 'Forest Haven',
    available: true,
    description: 'A cozy cabin surrounded by ancient forests, perfect for a peaceful getaway in nature.',
    bedrooms: 2,
    bathrooms: 1,
    sqft: 1200,
    address: '5678 Forest Trail',
    city: 'Boulder',
    state: 'CO',
    zip: '80302',
    amenities: [
      'WiFi',
      'Fireplace',
      'Full Kitchen',
      'Forest Views',
      'Hiking Access',
      'Parking',
      'Deck',
      'BBQ Grill'
    ],
    pricePerNight: 199,
    images: [
      '/images/forest-haven-1.jpg',
      '/images/hero-mountain.jpg',
      '/images/pine-ridge-lodge-2.jpg',
      '/images/pine-ridge-lodge-1.jpg'
    ],
    features: [
      {
        title: 'Forest Immersion',
        description: 'Completely surrounded by old-growth forest for ultimate privacy'
      },
      {
        title: 'Rustic Charm',
        description: 'Authentic log cabin with modern conveniences'
      },
      {
        title: 'Nature Access',
        description: 'Direct access to hiking trails and wildlife viewing'
      }
    ]
  }
]

export function getPropertyBySlug(slug: string): Property | undefined {
  return properties.find(property => property.slug === slug)
}

export function getAllProperties(): Property[] {
  return properties
}
