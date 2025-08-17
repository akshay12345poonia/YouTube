
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchVideos } from "../store/slices/videosSlice"
import VideoCard from "../components/VideoCard"
import LoadingSpinner from "../components/LoadingSpinner"

const Home = () => {
  const dispatch = useDispatch()
  const { videosList, loading, error } = useSelector((state) => state.videos)

  useEffect(() => {
    dispatch(fetchVideos())
  }, [dispatch])

  if (loading) {
    return <LoadingSpinner />
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-red-500 mb-2">Error Loading Videos</h2>
          <p className="text-gray-400">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {videosList.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  )
}

export default Home
