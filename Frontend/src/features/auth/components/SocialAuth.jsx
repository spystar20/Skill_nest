import React from 'react'

const SocialAuth = () => {
  const googleAuthUrl = `${import.meta.env.VITE_BACKEND_URL}/auth/google`

  return (
    <div className="flex flex-col">

      <div className='flex items-center justify-center gap-3 my-4 px-12'><span className='flex-1 h-px bg-gray-500'></span><span className='text-sm text-gray-700 capitalize'>or continue with</span><span className='flex-1 h-px bg-gray-500'></span></div>
                  
      <div className="flex items-center justify-center">
        <a
          href={googleAuthUrl}
          aria-label="Continue with Google"
          className="transition-all duration-200 hover:scale-110"
        >
          <img
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
            alt="Google"
            className="h-6 w-6"
          />
        </a>
      </div>
    </div>
  )
}

export default SocialAuth