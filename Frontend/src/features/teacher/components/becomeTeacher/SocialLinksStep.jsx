import React from 'react'
import { inputClass } from './formStyles'

const SocialLinksStep = ({ formData, updateField, onBack, onSubmit }) => {
  return (
    <>
      <div>
        <h2 className="font-heading text-2xl font-semibold text-primary sm:text-3xl">
          Portfolio & Social Links
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-text-light sm:text-base">
          Add links to your professional profiles and portfolio so students can learn more about your work and achievements.
        </p>
      </div>

      <form className="flex w-full flex-col gap-5">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-text">Website</label>
          <input
            value={formData.website}
            onChange={e => updateField('website', e.target.value)}
            type="text"
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-text">LinkedIn</label>
          <input
            value={formData.linkdin}
            onChange={e => updateField('linkdin', e.target.value)}
            type="text"
            className={inputClass}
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
          onClick={onSubmit}
          className="rounded-lg bg-button px-6 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-button-hover"
        >
          Submit
        </button>
      </div>
    </>
  )
}

export default SocialLinksStep