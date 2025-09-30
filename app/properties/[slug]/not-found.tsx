import Link from 'next/link'
import { ArrowLeft, Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-primary-50 flex items-center justify-center">
      <div className="text-center">
        <div className="w-24 h-24 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <Home className="w-12 h-12 text-white" />
        </div>
        <h1 className="text-4xl font-bold text-dark-900 mb-4">Property Not Found</h1>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          The property you're looking for doesn't exist or has been moved.
        </p>
        <Link
          href="/#properties"
          className="inline-flex items-center btn-primary"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Properties
        </Link>
      </div>
    </div>
  )
}
