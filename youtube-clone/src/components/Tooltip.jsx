

const Tooltip = ({ children, text, position = "bottom" }) => {
  const positionClasses = {
    top: "bottom-full mb-2",
    bottom: "top-full mt-2",
    left: "right-full mr-2",
    right: "left-full ml-2",
  }

  return (
    <div className="relative group">
      {children}
      <div
        className={`absolute ${positionClasses[position]} left-1/2 transform -translate-x-1/2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none`}
      >
        {text}
      </div>
    </div>
  )
}

export default Tooltip
