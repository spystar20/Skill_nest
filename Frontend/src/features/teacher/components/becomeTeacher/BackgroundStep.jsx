import React from 'react'
import Select from 'react-select'
import { experienceOptions, selectStyles, inputClass } from './formStyles'

const BackgroundStep = ({ formData, updateField, onNext }) => {
  return (
    <>
      <div>
        <h2 className="font-heading text-2xl font-semibold text-primary sm:text-3xl">
          Professional Background
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-text-light sm:text-base">
          Tell students about your professional experience and current role. This helps build trust and showcase your expertise.
        </p>
      </div>

      <form className="flex w-full flex-col gap-5">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-text">Professional Title</label>
          <input
            value={formData.title}
            onChange={e => updateField('title', e.target.value)}
            type="text"
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-text">Experience</label>
          <Select
            value={experienceOptions.find(option => option.value === formData.experience) || null}
            onChange={selected => updateField('experience', selected?.value || '')}
            isClearable
            options={experienceOptions}
            styles={selectStyles}
            placeholder="Select your experience"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-text">Organization</label>
          <input
            value={formData.organization}
            onChange={e => updateField('organization', e.target.value)}
            type="text"
            className={inputClass}
          />
        </div>
      </form>

      <div className="flex justify-end">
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

export default BackgroundStep