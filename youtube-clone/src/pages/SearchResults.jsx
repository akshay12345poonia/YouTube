"use client"

import { useEffect } from "react"
import { useSearchParams } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { fetchSuggestedVideos } from "../store/slices/videosSlice"
import VideoCard from "../components/VideoCard"
import LoadingSpinner from "../components/LoadingSpinner"

const SearchResults = () => {
  const [searchParams] = useSearchParams()
  const query = searchParams.get("q")
  const dispatch = useDispatch()
  const { suggestedVideos, loading } = useSelector((state) => state.videos)

  useEffect(() => {
    if (query) {
      dispatch(fetchSuggestedVideos(query))
    }
  }, [dispatch, query])

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-medium text-white mb-6">Search results for "{query}"</h1>

      {suggestedVideos.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {suggestedVideos.map((video) => (
            <VideoCard key={video.id.videoId || video.id} video={video} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <i className="fas fa-search text-gray-400 text-6xl mb-4"></i>
          <h2 className="text-xl font-medium text-white mb-2">No results found</h2>
          <p className="text-gray-400">Try different keywords or check your spelling</p>
        </div>
      )}
    </div>
  )
}

export default SearchResults
