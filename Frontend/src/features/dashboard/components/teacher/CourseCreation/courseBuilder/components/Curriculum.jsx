
import React from 'react'
import SmallLoader from '@/Components/common/SmallLoader'
import AddSectionForm from './AddSectionForm'
import SectionItem from './SectionItem'

const Curriculum = ({
  sections,
  sectionLoading,
  sectionError,

  addsection,
  title,
  setTitle,
  onToggleAddSection,
  onAddSection,
  isCreatingSection,

  sectionProps
}) => {
  return (
    <div className="bg-white border rounded-xl p-5">

      {/* Curriculum Header */}
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-semibold">
          Course Curriculum
        </h2>

        <button
          onClick={onToggleAddSection}
          className="bg-black text-white px-4 py-2 rounded-lg text-sm"
        >
          + Add Section
        </button>
      </div>

      {/* Add Section Form */}
      {addsection && (
        <AddSectionForm
          title={title}
          setTitle={setTitle}
          onSave={onAddSection}
          isLoading={isCreatingSection}
        />
      )}

      {/* Sections */}
      {sectionLoading ? (
        <div className="flex justify-center py-8">
          <SmallLoader size={22} />
        </div>
      ) : sectionError ? (
        <p className="text-red-500 text-sm py-4">
          Unable to load sections.
        </p>
      ) : sections.length === 0 ? (
        <p className="text-neutral-400 text-sm py-6 text-center">
          No sections added yet.
        </p>
      ) : (
        <div className="space-y-3">
          {sections.map((section) => (
            <SectionItem
              key={section._id}
              section={section}
              {...sectionProps}
            />
          ))}
        </div>
      )}

    </div>
  )
}

export default Curriculum
