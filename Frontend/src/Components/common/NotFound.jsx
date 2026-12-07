
import React from 'react'
import { Link } from 'react-router-dom'
import { FiArrowLeft } from 'react-icons/fi'

const NotFound = () => {
  return (
    <div className="min-h-screen bg-page flex items-center justify-center px-5 py-12">
      <div className="max-w-2xl w-full text-center">

        <p className="font-span text-accent text-lg mb-3">
          Oops! A little detour...
        </p>

        <h1 className="text-[120px] md:text-[180px] leading-none font-heading font-extrabold text-primary">
          404
        </h1>

        <h2 className="text-text text-2xl md:text-4xl font-heading font-bold mt-4">
          Page Not Found
        </h2>

        <p className="text-text-light font-body text-sm md:text-base mt-4 max-w-md mx-auto leading-relaxed">
          The page you're looking for might have been moved,
          removed, or never existed. Let's get you back on track.
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-2 mt-8 px-7 py-3 rounded-xl bg-button hover:bg-button-hover text-white font-body font-medium transition-all hover:-translate-y-1 shadow-md"
        >
          <FiArrowLeft />
          Back to Home
        </Link>

        <p className="font-certificate text-xs text-text-light mt-12">
          SKILLNEST · KEEP LEARNING, KEEP GROWING
        </p>

      </div>
    </div>
  )
}

export default NotFound
