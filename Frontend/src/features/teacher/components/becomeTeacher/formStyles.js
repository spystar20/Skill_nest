export const experienceOptions = [
  { value: '0-1 Years', label: '0-1 Years' },
  { value: '1-3 Years', label: '1-3 Years' },
  { value: '3-5 Years', label: '3-5 Years' },
  { value: '5-10 Years', label: '5-10 Years' },
  { value: '10+ Years', label: '10+ Years' }
]

export const expertiseOptions = [
  { value: 'Web Development', label: 'Web Development' },
  { value: 'Mobile Development', label: 'Mobile Development' },
  { value: 'AI & Machine Learning', label: 'AI & Machine Learning' },
  { value: 'Design', label: 'Design' },
  { value: 'Marketing', label: 'Marketing' }
]

export const selectStyles = {
  control: (base, state) => ({
    ...base,
    minHeight: '44px',
    borderRadius: '8px',
    borderColor: state.isFocused ? '#7C8FD6' : '#E5E7EB',
    boxShadow: state.isFocused ? '0 0 0 1px #7C8FD6' : 'none',
    '&:hover': { borderColor: '#7C8FD6' }
  }),
  option: (base, state) => ({
    ...base,
    backgroundColor: state.isSelected
      ? '#0A1931'
      : state.isFocused
        ? '#EEF2FF'
        : 'white',
    color: state.isSelected ? 'white' : '#111827',
    cursor: 'pointer'
  }),
  menu: base => ({
    ...base,
    borderRadius: '8px',
    overflow: 'hidden',
    zIndex: 20
  })
}

export const inputClass = 'w-full rounded-lg border border-border bg-card px-3 py-2.5 text-sm text-text outline-none transition focus:border-accent focus:ring-1 focus:ring-accent placeholder:text-text-light'