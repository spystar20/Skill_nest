
import React from 'react'
import SmallLoader from '@/Components/common/SmallLoader'

const AddLessonForm = ({
  lesson,
  setLesson,
  onSave,
  isLoading
}) => {
  return (
    <div className="ml-8 mt-4 bg-neutral-50 rounded-xl p-4">
      <input
        value={lesson}
        onChange={(e) => setLesson(e.target.value)}
        placeholder="Lesson title"
        disabled={isLoading}
        className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-200"
      />

      <button
        onClick={onSave}
        disabled={isLoading || !lesson.trim()}
        className="mt-3 bg-black text-white px-4 py-2 rounded-lg hover:bg-neutral-800 flex items-center gap-2 disabled:opacity-60"
      >
        {isLoading ? (
          <>
            <SmallLoader size={15} />
            Saving Lesson...
          </>
        ) : (
          'Save Lesson'
        )}
      </button>
    </div>
  )
}

export default AddLessonForm
