
import React from 'react'
import { MdPlayArrow } from 'react-icons/md'
import { PiPencil } from 'react-icons/pi'
import { ImBin } from 'react-icons/im'
import SmallLoader from '@/Components/common/SmallLoader'

import LessonList from './LessonList'
import AddLessonForm from './AddLessonForm'

const SectionItem = ({
  section,
  expandedSection,
  editingSection,
  title,
  setTitle,
  onToggle,
  onStartEdit,
  onCancelEdit,
  onEdit,
  onDelete,
  isEditingSection,
  isDeletingSection,
  deletingSectionId,

  lessonArr,
  lessonLoading,
  lessonError,
  deletingLessonId,
  onDeleteLesson,
  onOpenLesson,

  activeSection,
  lesson,
  setLesson,
  onAddLesson,
  isCreatingLesson,
  onToggleAddLesson
}) => {
  const isExpanded = expandedSection === section._id
  const isEditing = editingSection === section._id

  return (
    <div className="border border-neutral-200 rounded-xl overflow-hidden bg-white">

      {/* Section Header */}
      <div
        onClick={() => onToggle(section._id)}
        className="flex justify-between items-center px-4 py-4 cursor-pointer hover:bg-neutral-50 transition"
      >
        <div className="flex items-center gap-2">

          <MdPlayArrow
            className={`text-xl transition-transform duration-300 ${
              isExpanded ? 'rotate-90' : ''
            }`}
          />

          {isEditing ? (
            <div
              className="flex items-center gap-2"
              onClick={(e) => e.stopPropagation()}
            >
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="border rounded-lg px-3 py-1 text-sm outline-none"
                autoFocus
                disabled={isEditingSection}
              />

              <button
                onClick={() => onEdit(section._id)}
                disabled={isEditingSection || !title.trim()}
                className="bg-black text-white px-3 py-1 rounded-lg text-sm flex items-center gap-2 disabled:opacity-60"
              >
                {isEditingSection ? (
                  <>
                    <SmallLoader size={13} />
                    Saving
                  </>
                ) : (
                  'Save'
                )}
              </button>

              <button
                onClick={onCancelEdit}
                disabled={isEditingSection}
                className="border px-3 py-1 rounded-lg text-sm"
              >
                Cancel
              </button>
            </div>
          ) : (
            <h3 className="font-semibold text-lg capitalize">
              {section.title}
            </h3>
          )}
        </div>

        {/* Section Actions */}
        <span
          className="flex gap-1"
          onClick={(e) => e.stopPropagation()}
        >
          <span
            onClick={() => {
              if (isEditingSection || isDeletingSection) return
              onStartEdit(section)
            }}
            className="bg-neutral-800 hover:scale-110 duration-200 ease-in transition-all p-1 border border-neutral-700 rounded-full text-white/80 flex items-center justify-center text-sm cursor-pointer"
          >
            <PiPencil />
          </span>

          <span
            onClick={() => {
              if (isDeletingSection) return
              onDelete(section._id)
            }}
            className="bg-neutral-800 hover:scale-110 duration-200 ease-in transition-all border border-neutral-700 p-1 rounded-full text-white/80 flex items-center justify-center text-sm cursor-pointer"
          >
            {deletingSectionId === section._id ? (
              <SmallLoader size={13} />
            ) : (
              <ImBin />
            )}
          </span>
        </span>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="px-4 pb-4">

          {/* Lessons */}
          <div className="space-y-2">
            {lessonLoading ? (
              <div className="flex justify-center py-6">
                <SmallLoader size={20} />
              </div>
            ) : lessonError ? (
              <p className="text-sm text-red-500 py-4 ml-8">
                Unable to load lessons.
              </p>
            ) : lessonArr.length === 0 ? (
              <p className="text-sm text-neutral-400 ml-8 py-3">
                No lessons added yet.
              </p>
            ) : (
              <LessonList
                lessons={lessonArr}
                isLoading={lessonLoading}
                isError={lessonError}
                deletingLessonId={deletingLessonId}
              onDelete={(lessonId) => onDeleteLesson(lessonId, section._id)}
onOpenLesson={(item) => onOpenLesson(item, section._id)}
              />
            )}
          </div>

          {/* Add Lesson Form */}
          {activeSection === section._id && (
            <AddLessonForm
              lesson={lesson}
              setLesson={setLesson}
              onSave={() => onAddLesson(section._id)}
              isLoading={isCreatingLesson}
            />
          )}

          {/* Add Lesson Button */}
          <button
            onClick={() => onToggleAddLesson(section._id)}
            disabled={isCreatingLesson}
            className="ml-8 mt-4 text-blue-600 hover:text-blue-700 text-sm font-medium disabled:opacity-50"
          >
            + Add Lesson
          </button>

        </div>
      )}
    </div>
  )
}

export default SectionItem
