const AuthHeader = ({ title, highlight, description }) => {
  return (
    <div className="flex flex-col md:gap-4 md:py-4">
      <h2 className="font-body text-2xl font-semibold capitalize text-slate-900 md:text-3xl">
        {title}{' '}
        {highlight && (
          <span className="bg-gradient-to-br from-[#728ccd] to-[#364c84] bg-clip-text font-[Merienda] italic text-transparent">
            {highlight}
          </span>
        )}
      </h2>

      <p className="max-w-lg font-body text-sm text-gray-700">
        {description}
      </p>
    </div>
  )
}

export default AuthHeader