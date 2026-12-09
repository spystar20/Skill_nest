
import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ImBin, ImSpinner8 } from 'react-icons/im'
import { MdPlayArrow } from 'react-icons/md'
import { PiPencil } from 'react-icons/pi'
import { toast } from 'sonner'

import {
  useCreateLesson,
  useCreateSection,
  useDeleteLesson,
  useDeleteSection,
  useEditSection,
  usePublishCourse
} from '@/features/courses/hooks/courseMutation'

import {
  useCourseById,
  useLessons,
  useSection
} from '@/features/courses/hooks/useCourse'

import Loader from '@/Components/common/Loader'
import SmallLoader from '@/Components/common/SmallLoader'
import EditableProjectCard from './courseBuilder/components/EditableProjectCard'
import { useAuth } from '@/context/AuthContext'

const CourseBuilder = () => {
  const { courseId } = useParams()
  const navigate = useNavigate()
const {user}=useAuth()
  // Form states
  const [title, setTitle] = useState('')
  const [lesson, setLesson] = useState('')
  const [editingSection, setEditingSection] = useState(null)
  const [addsection, setAddsection] = useState(false)
  const [activeSection, setActiveSection] = useState(null)
  const [expandedSection, setExpandedSection] = useState(null)

  // Track individual delete operations
  const [deletingSectionId, setDeletingSectionId] = useState(null)
  const [deletingLessonId, setDeletingLessonId] = useState(null)

  // Queries
  const {
    isLoading: courseLoading,
    isError: courseError,
    data
  } = useCourseById(courseId)

  const {
    isLoading: sectionLoading,
    isError: sectionError,
    data: section
  } = useSection(courseId)

  const {
    isLoading: lessonLoading,
    isError: lessonError,
    data: lessons
  } = useLessons(expandedSection)

  // Mutations
  const {
    mutate: publishCourse,
    isPending: isPublishing
  } = usePublishCourse()

  const {
    mutate: createSection,
    isPending: isCreatingSection
  } = useCreateSection()

  const {
    mutate: editSectionApi,
    isPending: isEditingSection
  } = useEditSection()

  const {
    mutate: deleteSection,
    isPending: isDeletingSection
  } = useDeleteSection()

  const {
    mutate: createLesson,
    isPending: isCreatingLesson
  } = useCreateLesson()

  const {
    mutate: deleteLessonApi,
    isPending: isDeletingLesson
  } = useDeleteLesson()

  const course = data?.course || {}
  const sections = section || []
  const lessonArr = lessons || []

  // Expand/collapse section
  const handleExpandedSection = (sectionId) => {
    setExpandedSection(prev =>
      prev === sectionId ? null : sectionId
    )
  }

  // Toggle add section form
  const handleToggleSection = () => {
    setAddsection(prev => !prev)
    setTitle('')
  }

  // Create section
  const handleSection = () => {
    if (!title.trim()) {
      toast.error('Please enter a section title')
      return
    }

    createSection(
      { courseId, title },
      {
        onSuccess: () => {
          toast.success('Section created successfully')
          setAddsection(false)
          setTitle('')
        },
        onError: () => {
          toast.error('Failed to create section')
        }
      }
    )
  }

  // Edit section
  const editSection = (sectionId) => {
    if (!title.trim()) {
      toast.error('Please enter a section title')
      return
    }

    editSectionApi(
      { sectionId, courseId, title },
      {
        onSuccess: () => {
          toast.success('Section title updated')
          setEditingSection(null)
          setTitle('')
        },
        onError: () => {
          toast.error('Failed to update section')
        }
      }
    )
  }

  // Delete section
  const handleDelete = (sectionId) => {
    setDeletingSectionId(sectionId)

    deleteSection(
      { sectionId, courseId },
      {
        onSuccess: () => {
          toast.success('Section deleted successfully')

          if (expandedSection === sectionId) {
            setExpandedSection(null)
          }
        },
        onError: () => {
          toast.error('Failed to delete section')
        },
        onSettled: () => {
          setDeletingSectionId(null)
        }
      }
    )
  }

  // Create lesson
  const handleLesson = (sectionId) => {
    if (!lesson.trim()) {
      toast.error('Please enter a lesson title')
      return
    }

    createLesson(
      { sectionId, courseId, lesson },
      {
        onSuccess: () => {
          toast.success('Lesson added successfully')
          setLesson('')
          setActiveSection(null)
        },
        onError: () => {
          toast.error('Failed to add lesson')
        }
      }
    )
  }

  // Delete lesson
  const deleteLesson = (sectionId, lessonId) => {
    setDeletingLessonId(lessonId)

    // Keeping your existing API arguments unchanged
    deleteLessonApi(
      { sectionId, courseId },
      {
        onSuccess: () => {
          toast.success('Lesson deleted successfully')
        },
        onError: () => {
          toast.error('Failed to delete lesson')
        },
        onSettled: () => {
          setDeletingLessonId(null)
        }
      }
    )
  }

  // Publish course
  const handleStatus = (status) => {
    publishCourse(
      { courseId, status },
      {
        onSuccess: () => {
          toast.success('Course published successfully')
          navigate('/dashboard/teacher/my-courses')
        },
        onError: () => {
          toast.error('Failed to publish course')
        }
      }
    )
  }

  // Initial loading
  if (courseLoading) {
    return <Loader />
  }

  // Course error
  if (courseError) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500">
          Unable to load course. Please try again.
        </p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-neutral-100 px-10 py-8">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <button
            onClick={() => navigate('/dashboard/teacher/my-courses')}
            className="text-sm text-neutral-500 hover:text-black"
          >
            ← Back to Courses
          </button>

          <h1 className="text-3xl font-bold mt-2">
            {course?.title}
          </h1>

          <p className="text-neutral-500">
            Build and manage your course curriculum
          </p>
        </div>

        <div className="flex gap-3">
          <button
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

      {/* Main Layout */}
      <div className="grid grid-cols-12 gap-6">

        {/* Left */}
        <div className="col-span-3">
          <div className="sticky top-6 flex flex-col gap-4">
            <EditableProjectCard course={course} />
          </div>
        </div>

        {/* Right */}
        <div className="col-span-9">
          <div className="bg-white rounded-2xl p-6 shadow-sm">

            {/* Curriculum Header */}
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl font-semibold">
                  Curriculum
                </h2>

                <p className="text-sm text-neutral-500 mt-1">
                  Organize your course into sections and lessons
                </p>
              </div>

              <button
                onClick={handleToggleSection}
                disabled={isCreatingSection}
                className="bg-black text-white px-4 py-2 rounded-lg hover:bg-neutral-800 transition disabled:opacity-60"
              >
                + Add Section
              </button>
            </div>

            {/* Add Section Form */}
            {addsection && (
              <div className="bg-neutral-50 border rounded-xl p-4 mb-6 flex gap-3">
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter section title..."
                  className="flex-1 bg-white border rounded-lg px-3 py-2 outline-none"
                  disabled={isCreatingSection}
                />

                <button
                  onClick={handleSection}
                  disabled={isCreatingSection || !title.trim()}
                  className="bg-black text-white px-4 py-2 rounded-lg flex items-center gap-2 disabled:opacity-60"
                >
                  {isCreatingSection ? (
                    <>
                      <SmallLoader size={15} />
                      Saving...
                    </>
                  ) : (
                    'Save'
                  )}
                </button>
              </div>
            )}

            {/* Section Loading */}
            {sectionLoading ? (
              <div className="flex justify-center py-12">
                <SmallLoader size={24} />
              </div>
            ) : sectionError ? (
              <p className="text-center text-red-500 py-8">
                Unable to load sections. Please try again.
              </p>
            ) : sections.length === 0 ? (

              /* Empty State */
              <div className="border-2 border-dashed rounded-xl p-12 text-center">
                <h3 className="text-xl font-semibold">
                  Start Building Your Course
                </h3>

                <p className="text-neutral-500 mt-2">
                  Create your first section and begin adding lessons.
                </p>

                <button
                  onClick={handleToggleSection}
                  className="mt-5 bg-black text-white px-4 py-2 rounded-lg"
                >
                  Add First Section
                </button>
              </div>

            ) : (

              /* Sections */
              <div className="space-y-3">

                {sections.map((section) => (
                  <div
                    key={section._id}
                    className="border border-neutral-200 rounded-xl overflow-hidden bg-white"
                  >

                    {/* Section Header */}
                    <div
                      onClick={() => handleExpandedSection(section._id)}
                      className="flex justify-between items-center px-4 py-4 cursor-pointer hover:bg-neutral-50 transition"
                    >
                      <div className="flex items-center gap-2">

                        <MdPlayArrow
                          className={`text-xl transition-transform duration-300 ${
                            expandedSection === section._id
                              ? 'rotate-90'
                              : ''
                          }`}
                        />

                        {editingSection === section._id ? (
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
                              onClick={() => editSection(section._id)}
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
                              onClick={() => {
                                setEditingSection(null)
                                setTitle('')
                              }}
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

                            setEditingSection(section._id)
                            setTitle(section.title)
                          }}
                          className="bg-neutral-800 hover:scale-110 duration-200 ease-in transition-all p-1 border border-neutral-700 rounded-full text-white/80 flex items-center justify-center text-sm cursor-pointer"
                        >
                          <PiPencil />
                        </span>

                        <span
                          onClick={() => {
                            if (isDeletingSection) return
                            handleDelete(section._id)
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
                    {expandedSection === section._id && (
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
                            lessonArr.map((lesson) => (
                              <div
                                key={lesson._id}
                                className="ml-8 flex items-center justify-between bg-neutral-50 px-4 py-3 rounded-lg"
                              >
                                <div className="flex items-center gap-2">
                                  <MdPlayArrow className="text-neutral-400" />

                                  <span
                                    onClick={() =>
                                      navigate(
                                        `/courseBuilder/${courseId}/section/${section._id}/lesson/${lesson._id}`
                                      )
                                    }
                                    className="text-sm font-medium cursor-pointer"
                                  >
                                    {lesson.lesson}
                                  </span>
                                </div>

                                <span
                                  className="flex gap-1"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <span
                                    onClick={() => {
                                      if (isDeletingLesson) return
                                      deleteLesson(section._id, lesson._id)
                                    }}
                                    className="bg-neutral-800 hover:scale-110 duration-200 ease-in transition-all border border-neutral-700 p-1 rounded-full text-white/80 flex items-center justify-center text-xs cursor-pointer"
                                  >
                                    {deletingLessonId === lesson._id ? (
                                      <SmallLoader size={12} />
                                    ) : (
                                      <ImBin />
                                    )}
                                  </span>
                                </span>
                              </div>
                            ))
                          )}

                        </div>

                        {/* Add Lesson Form */}
                        {activeSection === section._id && (
                          <div className="ml-8 mt-4 bg-neutral-50 rounded-xl p-4">

                            <input
                              value={lesson}
                              onChange={(e) => setLesson(e.target.value)}
                              placeholder="Lesson title"
                              className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-200"
                              disabled={isCreatingLesson}
                            />

                            <button
                              onClick={() => handleLesson(section._id)}
                              disabled={isCreatingLesson || !lesson.trim()}
                              className="mt-3 bg-black text-white px-4 py-2 rounded-lg hover:bg-neutral-800 flex items-center gap-2 disabled:opacity-60"
                            >
                              {isCreatingLesson ? (
                                <>
                                  <SmallLoader size={15} />
                                  Saving Lesson...
                                </>
                              ) : (
                                'Save Lesson'
                              )}
                            </button>

                          </div>
                        )}

                        {/* Add Lesson Button */}
                        <button
                          onClick={() => {
                            setActiveSection(
                              activeSection === section._id
                                ? null
                                : section._id
                            )
                            setLesson('')
                          }}
                          disabled={isCreatingLesson}
                          className="ml-8 mt-4 text-blue-600 hover:text-blue-700 text-sm font-medium disabled:opacity-50"
                        >
                          + Add Lesson
                        </button>

                      </div>
                    )}

                  </div>
                ))}

              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CourseBuilder
