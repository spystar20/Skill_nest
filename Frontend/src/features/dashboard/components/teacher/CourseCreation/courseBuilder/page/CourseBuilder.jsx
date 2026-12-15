
import React, { useState } from 'react'
import { useAsyncError, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { useCreateLesson,useCreateSection,useDeleteLesson,  useDeleteSection, useEditSection,usePublishCourse} from '@/features/courses/hooks/courseMutation'
import {useCourseById,useLessons,useSection} from '@/features/courses/hooks/useCourse'
import Loader from '@/Components/common/Loader'
import SmallLoader from '@/Components/common/SmallLoader'
import EditableProjectCard from '../components/EditableProjectCard'
import { useAuth } from '@/context/AuthContext'
import Header from '../components/Header'
import Curriculum from '../components/Curriculum'
import ShowPreview from '../components/ShowPreview'

const CourseBuilder = () => {
  const { courseId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  // Form states
  const [preview,setPreview]=useState(false)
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

      <Header title={course?.title} showPreview={()=>setPreview(true)} isPublishing={isPublishing} handleStatus={handleStatus} />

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
          <Curriculum
  sections={sections}
  sectionLoading={sectionLoading}
  sectionError={sectionError}
  addsection={addsection}
  title={title}
  setTitle={setTitle}
  onToggleAddSection={handleToggleSection}
  onAddSection={handleSection}
  isCreatingSection={isCreatingSection}
  sectionProps={{
    expandedSection,
    editingSection,
    title,
    setTitle,
    onToggle: handleExpandedSection,
    onStartEdit: (section) => {
      setEditingSection(section._id)
      setTitle(section.title)
    },
    onCancelEdit: () => {
      setEditingSection(null)
      setTitle('')
    },
    onEdit: editSection,
    onDelete: handleDelete,
    isEditingSection,
    isDeletingSection,
    deletingSectionId,
    lessonArr,
    lessonLoading,
    lessonError,
    deletingLessonId,
    onDeleteLesson: (lessonId, sectionId) => deleteLesson(sectionId, lessonId),
    onOpenLesson: (item, sectionId) => {
      navigate(`/courseBuilder/${courseId}/section/${sectionId}/lesson/${item._id}`)
    },
    activeSection,
    lesson,
    setLesson,
    onAddLesson: handleLesson,
    isCreatingLesson,
    onToggleAddLesson: (sectionId) => {
      setActiveSection(activeSection === sectionId ? null : sectionId)
      setLesson('')
    }
  }}
/>
        </div>
      </div>
      {setPreview &&(
        <ShowPreview course={course} onClose={()=>setPreview(close)}/>
      )}
    </div>
  )
}

export default CourseBuilder
