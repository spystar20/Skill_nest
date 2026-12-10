
import React from 'react'
import SmallLoader from '@/Components/common/SmallLoader'

const AddSectionForm = ({
  title,
  setTitle,
  onSave,
  isLoading
}) => {
  return (
    <div className="bg-neutral-50 border rounded-xl p-4 mb-6 flex gap-3">

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter section title..."
        className="flex-1 bg-white border rounded-lg px-3 py-2 outline-none"
        disabled={isLoading}
      />

      <button
        onClick={onSave}
        disabled={isLoading || !title.trim()}
        className="bg-black text-white px-4 py-2 rounded-lg flex items-center gap-2 disabled:opacity-60"
      >
        {isLoading ? (
          <>
            <SmallLoader size={15} />
            Saving...
          </>
        ) : (
          'Save'
        )}
      </button>

    </div>
  )
}

export default AddSectionForm
