const AuthVisualPanel = ({ image, tagline, title }) => {
  return (
    <div className="hidden md:flex flex-col items-start justify-end rounded-2xl p-10 lg:p-16 box">
      <img
        src={image}
        alt=""
        className="mb-12 w-full object-contain"
      />

      <div className="flex flex-col gap-2 text-white">
        <h6 className="font-body text-sm font-semibold capitalize">
          {tagline}
        </h6>

        <h2 className="font-heading text-4xl font-bold lg:text-5xl">
          {title}
        </h2>
      </div>
    </div>
  )
}

export default AuthVisualPanel