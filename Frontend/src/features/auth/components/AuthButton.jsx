const AuthButton = ({
  children,
  type = 'submit',
  isLoading = false,
  disabled = false,
  loadingText = 'Please wait...',
  onClick
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className="w-full rounded-xl bg-gradient-to-tr from-[#95b1ee] to-[#728ccd] px-5 py-2.5 text-lg font-medium capitalize text-white transition-all hover:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
    >
      {isLoading ? loadingText : children}
    </button>
  )
}

export default AuthButton