import React from 'react'

const StepProgress = ({ step }) => {
  const steps = ['Background', 'Expertise', 'Social']

  return (
    <div className="px-5 pt-8 sm:px-8">
      <div className="flex items-center justify-center">
        {steps.map((label, index) => {
          const item = index + 1

          return (
            <React.Fragment key={label}>
              <div className="flex min-w-0 flex-col items-center">
                <div className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold transition-all duration-300 sm:h-10 sm:w-10 ${
                  step >= item
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-text-light'
                }`}>
                  {item}
                </div>

                <span className={`mt-2 text-xs sm:text-sm ${
                  step >= item ? 'font-medium text-primary' : 'text-text-light'
                }`}>
                  {label}
                </span>
              </div>

              {index < steps.length - 1 && (
                <div className={`mx-2 mb-5 h-1 flex-1 rounded-full sm:mx-4 ${
                  step > item ? 'bg-accent' : 'bg-gray-100'
                }`} />
              )}
            </React.Fragment>
          )
        })}
      </div>
    </div>
  )
}

export default StepProgress