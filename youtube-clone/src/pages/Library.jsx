
const Library = () => {
  const libraryItems = [
    { icon: "fas fa-history", label: "History", count: 1234 },
    { icon: "fas fa-clock", label: "Watch Later", count: 45 },
    { icon: "fas fa-thumbs-up", label: "Liked Videos", count: 89 },
    { icon: "fas fa-list", label: "Playlists", count: 12 },
  ]

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-white mb-6">Library</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {libraryItems.map((item, index) => (
          <div key={index} className="p-6 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors cursor-pointer">
            <div className="flex items-center gap-4 mb-4">
              <i className={`${item.icon} text-white text-2xl`}></i>
              <h3 className="text-white font-medium text-lg">{item.label}</h3>
            </div>
            <p className="text-gray-400">{item.count} items</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Library
