
import React from 'react'
import { Link } from 'react-router-dom'
import { FiLock, FiArrowLeft } from 'react-icons/fi'

const Forbidden = () => {
  return (
    <div className="min-h-screen bg-page flex items-center justify-center px-5 py-12">
      <div className="max-w-xl w-full text-center">

        <div className="w-24 h-24 mx-auto rounded-3xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-7">
          <FiLock className="text-accent text-4xl" />
        </div>

        <p className="font-span text-accent text-lg mb-3">
          Hold on a moment!
        </p>

        <h1 className="text-7xl md:text-9xl font-heading font-extrabold text-primary">
          403
        </h1>

        <h2 className="text-text text-2xl md:text-4xl font-heading font-bold mt-4">
          Access Forbidden
        </h2>

        <p className="text-text-light font-body text-sm md:text-base mt-4 max-w-md mx-auto leading-relaxed">
          You don't have permission to access this page.
          Please check your account permissions or head back home.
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

export default Forbidden
