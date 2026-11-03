const FormField = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  autoComplete
}) => {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={name} className="font-medium text-gray-800">
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="w-full rounded-lg border border-gray-400 p-3 placeholder:capitalize hover:border-[#364c84] focus:border-[#364c84] focus:outline-none"
      />
    </div>
  )
}

export default FormField