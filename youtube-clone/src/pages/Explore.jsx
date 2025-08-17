
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchVideos } from "../store/slices/videosSlice"
import VideoCard from "../components/VideoCard"
import LoadingSpinner from "../components/LoadingSpinner"

const Explore = () => {
  const dispatch = useDispatch()
  const { videosList, loading } = useSelector((state) => state.videos)

  useEffect(() => {
    dispatch(fetchVideos())
  }, [dispatch])

  const categories = [
    { name: "Trending", icon: "fas fa-fire" },
    { name: "Music", icon: "fas fa-music" },
    { name: "Gaming", icon: "fas fa-gamepad" },
    { name: "News", icon: "fas fa-newspaper" },
    { name: "Sports", icon: "fas fa-trophy" },
    { name: "Learning", icon: "fas fa-graduation-cap" },
  ]

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-white mb-6">Explore</h1>

      {/* Category Pills */}
      <div className="flex gap-3 mb-8 overflow-x-auto scrollbar-hide">
        {categories.map((category) => (
          <button
            key={category.name}
            className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-full text-white whitespace-nowrap transition-colors"
          >
            <i className={`${category.icon} text-sm`}></i>
            <span>{category.name}</span>
          </button>
        ))}
      </div>

      {/* Videos Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {videosList.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  )
}

export default Explore
