
import React from 'react'
import { DotLottieReact } from '@lottiefiles/dotlottie-react'

const SmallLoader = ({ className = '' }) => {
  return (
    <div className={`${className}`}>
      <DotLottieReact
        src="https://lottie.host/046631cc-60a2-4062-9afc-09086332dfca/OrYkh7COcP.lottie"
        loop
        autoplay
        className="w-20 h-20"
      />
    </div>
  )
}

export default SmallLoader
