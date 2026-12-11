
import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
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
import EditableProjectCard from '../components/EditableProjectCard'
import { useAuth } from '@/context/AuthContext'
import Header from '../components/Header'
import AddSectionForm from '../components/AddSectionForm'

import SectionItem from '../components/SectionItem'

const CourseBuilder = () => {
  const { courseId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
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

      <Header title={course?.title} isPublishing={isPublishing} handleStatus={handleStatus} />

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
              <AddSectionForm title={title} setTitle={setTitle} onSave={handleSection} isLoading={isCreatingSection} />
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
<SectionItem key={section._id}  section={section} expandedSection={expandedSection} editingSection={editingSection} title={title} setTitle={setTitle}onToggle={handleExpandedSection}onStartEdit={(section) => {setEditingSection(section._id)
      setTitle(section.title)
    }} onCancelEdit={() => {setEditingSection(null) 
      setTitle('') }} onEdit={editSection} onDelete={handleDelete} isEditingSection={isEditingSection} isDeletingSection={isDeletingSection}
  deletingSectionId={deletingSectionId} lessonArr={lessonArr} lessonLoading={lessonLoading} lessonError={lessonError} deletingLessonId={deletingLessonId} onDeleteLesson={(lessonId) => deleteLesson(section._id, lessonId)}  onOpenLesson={(item) => { navigate(`/courseBuilder/${courseId}/section/${section._id}/lesson/${item._id}`) }} activeSection={activeSection} lesson={lesson} setLesson={setLesson}onAddLesson={handleLesson} isCreatingLesson={isCreatingLesson} onToggleAddLesson={(sectionId) => { setActiveSection(activeSection === sectionId ? null : sectionId)
     setLesson('')
    }} />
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
