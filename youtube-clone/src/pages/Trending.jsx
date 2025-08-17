
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchVideos } from "../store/slices/videosSlice"
import VideoCard from "../components/VideoCard"
import LoadingSpinner from "../components/LoadingSpinner"

const Trending = () => {
  const dispatch = useDispatch()
  const { videosList, loading } = useSelector((state) => state.videos)

  useEffect(() => {
    dispatch(fetchVideos())
  }, [dispatch])

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <div className="p-6">
      <div className="flex items-center gap-3 mb-6">
        <i className="fas fa-fire text-youtube-red text-2xl"></i>
        <h1 className="text-2xl font-bold text-white">Trending</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {videosList.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  )
}

export default Trending
