
import React from 'react'
import { DotLottieReact } from '@lottiefiles/dotlottie-react'

const SmallLoader = ({
  className = '',
  size = 20
}) => {
  return (
    <div
      className={`flex items-center justify-center shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <DotLottieReact
        src="https://lottie.host/046631cc-60a2-4062-9afc-09086332dfca/OrYkh7COcP.lottie"
        loop
        autoplay
        className="w-full h-full"
      />
    </div>
  )
}

export default SmallLoader
