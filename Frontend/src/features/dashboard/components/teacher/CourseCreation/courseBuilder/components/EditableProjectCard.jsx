
import React, { useEffect, useRef, useState } from 'react'
import { CiClock1 } from 'react-icons/ci'
import { FaStar } from 'react-icons/fa'
import { FiTrendingUp, FiEdit2, FiCheck, FiX } from 'react-icons/fi'
import { PiBookDuotone } from 'react-icons/pi'
import { formatTime } from '../../../../../../../utils/formatDuration'
import { toast } from 'sonner'
import { useCourseUpdate } from '../hooks/hook'

const EditableProjectCard = ({
  className = '',
  course,
  onCourseChange,
  onThumbnailChange
}) => {
  const [formData,setFormData]=useState({title:course?.title,category:course?.category,desc:course?.desc,price:course?.price,thumbnail:course?.thumbnail
})
  const [editingField, setEditingField] = useState(null)
  const [draftValue, setDraftValue] = useState('')
  const [imagePreview, setImagePreview] = useState('')
  const [selectedImage, setSelectedImage] = useState(null)
const {mutate:courseUpdate}=useCourseUpdate()
  const fileInputRef = useRef(null)


  // Clean up image preview URL
  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview)
      }
    }
  }, [imagePreview])

  // Start editing a field
  const handleEdit = (field) => {
    setEditingField(field)
    setDraftValue(formData?.[field] ?? '')
  }

  // updates backend data
  const handleSave = (field) => {
    if (
      typeof draftValue === 'string' &&
      !draftValue.trim()
    ) {
      return toast.error(`${field} cannot be empty`)
    }

    if (field === 'price' && Number(draftValue) < 0) {
      return toast.error('Price cannot be negative')
    }

    const value = field === 'price'
      ? Number(draftValue)
      : draftValue

    const updatedCourse = {
      ...formData,
      [field]: value
    }
const courseData = new FormData()
courseData.append('title',updatedCourse.title)
courseData.append('desc',updatedCourse.desc)
courseData.append('price',updatedCourse.price)
courseData.append('category',updatedCourse.category)   
if(selectedImage){
  courseData.append('thumbnail',selectedImage)
}
console.log([...courseData.entries()])
    courseUpdate({courseId:course._id,params:courseData},{
      onSuccess:(data)=>{
        const savedData = data.updatedCourse
        setFormData(savedData)
        onCourseChange?.(savedData)
    setEditingField(null)
    setDraftValue('')

      }
    })
  }

  // Cancel editing
  const handleCancel = () => {
    setEditingField(null)
    setDraftValue('')
  }

  // Replace thumbnail
  const handleImageChange = (e) => {
    const file = e.target.files?.[0]

    if (!file) return

    if (!file.type.startsWith('image/')) {
      return toast.error('Please select a valid image')
    }

    if (file.size > 2 * 1024 * 1024) {
      return toast.error('Image size should be less than 2MB')
    }

    if (imagePreview) {
      URL.revokeObjectURL(imagePreview)
    }

    const previewUrl = URL.createObjectURL(file)

    setSelectedImage(file)
    setImagePreview(previewUrl)

    const updatedCourse = {
      ...formData,
      thumbnail: previewUrl
    }

    setFormData(updatedCourse)
    onThumbnailChange?.(file)
    onCourseChange?.(updatedCourse)
    e.target.value = ''
  }

  // Reusable inline editor
  const renderEditableField = (
    field,
    value,
    className = '',
    inputClassName = ''
  ) => {
    return (
      <div className={`flex items-center gap-1 min-w-0 ${className}`}>
        {editingField === field ? (
          <>
            <input
              autoFocus
              type={field === 'price' ? 'number' : 'text'}
              min={field === 'price' ? 0 : undefined}
              value={draftValue}
              onChange={(e) => setDraftValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSave(field)
                if (e.key === 'Escape') handleCancel()
              }}
              className={`min-w-0 w-full bg-page border border-accent rounded px-2 py-1 outline-none ${inputClassName}`}
            />

            <button
              type="button"
              onClick={() => handleSave(field)}
              className="text-green-600 shrink-0"
              title="Save"
            >
              <FiCheck />
            </button>

            <button
              type="button"
              onClick={handleCancel}
              className="text-red-500 shrink-0"
              title="Cancel"
            >
              <FiX />
            </button>
          </>
        ) : (
          <>
            <span className="min-w-0 truncate">
              {value}
            </span>

            <button
              type="button"
              onClick={() => handleEdit(field)}
              className="text-text-light hover:text-accent shrink-0 opacity-60 hover:opacity-100 transition"
              title={`Edit ${field}`}
            >
              <FiEdit2 size={11} />
            </button>
          </>
        )}
      </div>
    )
  }

  return (
    <div className={`cards rounded-xl p-2.5 max-w-sm shadow-sm bg-card transition-all ${className}`}>

      {/* Thumbnail */}
      <div className="relative group">
        <img
          src={imagePreview || formData?.thumbnail}
          className="aspect-video w-full object-cover rounded-lg shadow-sm"
          alt={formData?.title || 'Course thumbnail'}
        />

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all rounded-lg flex flex-col items-center justify-center text-white gap-2"
        >
          <FiEdit2 size={20} />
          <span className="text-xs font-medium">
            Replace Thumbnail
          </span>
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={handleImageChange}
          className="hidden"
        />

        {/* Category */}
        <span className="py-0.5 px-2 text-[10px] shadow bg-primary/80 backdrop-blur rounded-full absolute top-2 left-2 text-white font-body max-w-[90%]">
          {renderEditableField(
            'category',
            formData?.category,
            'text-white',
            'text-white text-[10px]'
          )}
        </span>
      </div>

      <div className="flex flex-col gap-2 py-2">

        {/* Title and Description */}
        <div className="flex flex-col text-left gap-1">

          <div className="text-xs md:text-sm font-semibold leading-tight font-heading text-text">
            {renderEditableField(
              'title',
              formData?.title,
              'w-full',
              'text-xs md:text-sm font-semibold'
            )}
          </div>

          <div className="text-[11px] font-body text-text-light">
            {renderEditableField(
              'desc',
              formData?.desc,
              'w-full',
              'text-[11px]'
            )}
          </div>
        </div>

        {/* Course Badges */}
        <div className="flex items-center justify-start flex-wrap gap-1">

          <span className="py-0.5 px-1.5 text-[10px] font-medium shadow-2xs font-body rounded-full capitalize bg-page text-text-light flex flex-row gap-1 items-center">
            <PiBookDuotone className="text-xs" />
            {course?.sectionCount}
          </span>

          <span className="py-0.5 px-1.5 text-[10px] font-medium shadow-2xs font-body rounded-full bg-page text-text-light flex flex-row gap-1 items-center">
            <CiClock1 className="text-xs" />
            {formatTime(course?.duration)}
          </span>

          <span className="py-0.5 px-1.5 text-[10px] font-medium shadow-2xs rounded-full bg-accent text-white flex gap-1 items-center">
            <FiTrendingUp className="text-xs" />
            {course?.difficulty}
          </span>

          <span className="py-0.5 px-1.5 text-[10px] font-medium shadow-2xs rounded-full flex gap-1 items-center text-yellow-600 bg-yellow-100">
            <FaStar className="text-xs" />
            {course?.reviewCount > 0
              ? `${course.averageRating.toFixed(1)} (${course.reviewCount})`
              : 'New'}
          </span>
        </div>

        {/* Instructor Details */}
        <div className="flex justify-start items-center gap-2 pt-1">
          <img
            src={course?.thumbnail}
            className="object-cover w-6 h-6 rounded-full aspect-square"
            alt=""
          />

          <div className="flex flex-col justify-start items-start capitalize font-[outfit] leading-none">
            <span className="text-xs font-semibold text-text">
              {course?.instructor?.firstName}
            </span>
            <span className="font-medium text-[10px] text-text-light">
              instructor
            </span>
          </div>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between gap-2 mt-1">

          <div className="text-base font-semibold text-primary min-w-0">
            {editingField === 'price' ? (
              <div className="flex items-center gap-1">
                <span className="text-sm">₹</span>
                {renderEditableField(
                  'price',
                  formData?.price,
                  'w-full',
                  'text-sm'
                )}
              </div>
            ) : (
              <div className="flex items-center gap-1">
                <span>
                  {course?.price === 0
                    ? 'Free'
                    : `₹${course?.price}`}
                </span>
                <button
                  type="button"
                  onClick={() => handleEdit('price')}
                  className="text-text-light hover:text-accent"
                  title="Edit price"
                >
                  <FiEdit2 size={11} />
                </button>
              </div>
            )}
          </div>

          <span className="bg-accent font-heading text-white rounded-lg py-1.5 px-3.5 text-xs font-semibold shadow-xs">
            {course?.price === 0 ? 'Enroll Now' : 'Buy Now'}
          </span>
        </div>
      </div>

      {selectedImage && (
        <p className="text-[10px] text-green-600 px-1 pb-1 truncate">
          New thumbnail selected: {selectedImage.name}
        </p>
      )}
    </div>
  )
}

export default EditableProjectCard
