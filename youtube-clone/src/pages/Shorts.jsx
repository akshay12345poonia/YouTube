"use client"

const Shorts = () => {
  const shortsVideos = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    title: `Short Video ${i + 1}`,
    views: Math.floor(Math.random() * 1000000),
    thumbnail: `/placeholder.svg?height=400&width=300&query=short video ${i + 1}`,
  }))

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-white mb-6">Shorts</h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {shortsVideos.map((video) => (
          <div key={video.id} className="cursor-pointer group">
            <div className="relative aspect-[9/16] mb-2">
              <img
                src={video.thumbnail || "/placeholder.svg"}
                alt={video.title}
                className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform"
              />
              <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-1 py-0.5 rounded">
                0:
                {Math.floor(Math.random() * 60)
                  .toString()
                  .padStart(2, "0")}
              </div>
            </div>
            <h3 className="text-white text-sm font-medium line-clamp-2 mb-1">{video.title}</h3>
            <p className="text-gray-400 text-xs">{(video.views / 1000).toFixed(0)}K views</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Shorts
