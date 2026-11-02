import React from 'react'
import CreatableSelect from 'react-select/creatable'
import { expertiseOptions, selectStyles, inputClass } from './formStyles'

const ExpertiseStep = ({ formData, updateField, onNext, onBack }) => {
  return (
    <>
      <div>
        <h2 className="font-heading text-2xl font-semibold text-primary sm:text-3xl">
          Teaching Expertise
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-text-light sm:text-base">
          Share the subjects and skills you're most confident teaching. Students will use this information to discover your courses.
        </p>
      </div>

      <form className="flex w-full flex-col gap-5">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-text">Specialization</label>
          <CreatableSelect
            value={formData.specialization
              ? { value: formData.specialization, label: formData.specialization }
              : null}
            onChange={selected => updateField('specialization', selected?.value || '')}
            isClearable
            options={expertiseOptions}
            styles={selectStyles}
            placeholder="Choose or add your specialization"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-text">Bio</label>
          <textarea
            value={formData.bio}
            onChange={e => updateField('bio', e.target.value)}
            rows={5}
            className={`${inputClass} resize-y`}
          />
        </div>
      </form>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onBack}
          className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-text transition hover:bg-page"
        >
          Back
        </button>

        <button
          type="button"
          onClick={onNext}
          className="rounded-lg bg-button px-6 py-2.5 text-sm font-medium text-white transition hover:bg-button-hover"
        >
          Next
        </button>
      </div>
    </>
  )
}

export default ExpertiseStep