
import React from 'react'
import { MdDelete } from 'react-icons/md'
import { ImSpinner8 } from 'react-icons/im'

const LessonList = ({
  lessons,
  isLoading,
  isError,
  onDelete,
  deletingLessonId,
  onOpenLesson
}) => {
  if (isLoading) {
    return <p className="ml-8 mt-3 text-gray-500">Loading lessons...</p>
  }

  if (isError) {
    return <p className="ml-8 mt-3 text-red-500">Failed to load lessons.</p>
  }

  if (!lessons?.length) {
    return <p className="ml-8 mt-3 text-gray-500">No lessons added yet.</p>
  }
console.log(lessons)
  return (
    <div className="ml-8 mt-3 space-y-2">
      {lessons.map((item) => (
        <div
          key={item._id}
          className="flex items-center justify-between bg-white border rounded-lg p-3"
        >
          <button
            onClick={() => onOpenLesson(item)}
            className="text-left flex-1 text-gray-700 hover:text-black"
          >
            {item.lesson}
          </button>

          <button
            onClick={() => onDelete(item._id)}
            disabled={deletingLessonId === item._id}
            className="text-red-500 hover:text-red-700 disabled:opacity-50"
            aria-label="Delete lesson"
          >
            {deletingLessonId === item._id ? (
              <ImSpinner8 className="animate-spin" />
            ) : (
              <MdDelete size={19} />
            )}
          </button>
        </div>
      ))}
    </div>
  )
}

export default LessonList
