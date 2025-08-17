const LoadingSpinner = ({ size = "large", text = "Loading..." }) => {
  const sizeClasses = {
    small: "h-6 w-6",
    medium: "h-8 w-8",
    large: "h-12 w-12",
  }

  return (
    <div className="flex items-center justify-center h-full min-h-[200px]">
      <div className="flex flex-col items-center gap-4">
        <div className={`animate-spin rounded-full border-b-2 border-youtube-red ${sizeClasses[size]}`}></div>
        <p className="text-gray-400 text-sm">{text}</p>
      </div>
    </div>
  )
}

export default LoadingSpinner
