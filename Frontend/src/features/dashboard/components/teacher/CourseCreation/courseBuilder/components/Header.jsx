import React from 'react'
import { useNavigate } from 'react-router-dom'

const Header = ({title,handleStatus,isPublishing,showPreview}) => {
    const navigate = useNavigate()

  return (
  <div className="flex justify-between items-center mb-8">
        <div>
          <button
            onClick={() => navigate('/dashboard/teacher/my-courses')}
            className="text-sm text-neutral-500 hover:text-black"
          >
            ← Back to Courses
          </button>

          <h1 className="text-3xl font-bold mt-2">
            {title}
          </h1>

          <p className="text-neutral-500">
            Build and manage your course curriculum
          </p>
        </div>

        <div className="flex gap-3">
          <button onClick={showPreview}
            className="border px-4 py-2 rounded-lg"
          >
            Preview
          </button>

          <button
            onClick={() => handleStatus('published')}
            disabled={isPublishing}
            className="bg-gradient-to-r from-[#95b1ee] to-[#728ccd] text-white px-4 py-2 rounded-lg flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isPublishing ? (
              <>
                <SmallLoader size={16} />
                Publishing...
              </>
            ) : (
              'Publish'
            )}
          </button>
        </div>
      </div>

  )
}

export default Header