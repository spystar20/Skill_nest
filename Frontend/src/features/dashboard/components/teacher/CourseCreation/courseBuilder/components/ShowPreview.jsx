
import ProjectCard from '@/Components/common/ProjectCard'
import React from 'react'
import { FiX } from 'react-icons/fi'

const ShowPreview = ({ course, onClose }) => {
  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/40 backdrop-blur-md p-4">

      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-white text-3xl"
      >
        <FiX />
      </button>

      <div className="w-full max-w-sm">
        <ProjectCard course={course} />
      </div>

    </div>
  )
}

export default ShowPreview
