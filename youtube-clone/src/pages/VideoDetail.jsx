"use client"

import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { fetchVideoDetails, fetchSuggestedVideos } from "../store/slices/videosSlice"
import { formatViews, formatTimeAgo } from "../utils/formatters"
import SuggestedVideoCard from "../components/SuggestedVideoCard"
import LoadingSpinner from "../components/LoadingSpinner"

const VideoDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { currentVideo, suggestedVideos, loading } = useSelector((state) => state.videos)
  const { isAuthenticated } = useSelector((state) => state.auth)
  const [showFullDescription, setShowFullDescription] = useState(false)

  useEffect(() => {
    if (id) {
      dispatch(fetchVideoDetails(id))
      dispatch(fetchSuggestedVideos("popular videos"))
    }
  }, [dispatch, id])

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login")
    }
  }, [isAuthenticated, navigate])

  const handleSuggestedVideoClick = (videoId) => {
    navigate(`/video/${videoId}`)
  }

  if (loading || !currentVideo) {
    return <LoadingSpinner />
  }

  const {
    snippet: { title, description, channelTitle, publishedAt },
    statistics: { viewCount, likeCount },
  } = currentVideo

  return (
    <div className="flex gap-6 p-6 max-w-screen-2xl mx-auto">
      {/* Main Video Section */}
      <div className="flex-1">
        {/* Video Player */}
        <div className="aspect-video mb-4">
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${id}?autoplay=1`}
            title={title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="rounded-lg"
          ></iframe>
        </div>

        {/* Video Info */}
        <div className="mb-6">
          <h1 className="text-xl font-semibold text-white mb-2">{title}</h1>

          {/* Video Stats and Actions */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4 text-gray-400 text-sm">
              <span>{formatViews(Number.parseInt(viewCount))}</span>
              <span>•</span>
              <span>{formatTimeAgo(publishedAt)}</span>
            </div>

            <div className="flex items-center gap-2">
              <button className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-full transition-colors">
                <i className="fas fa-thumbs-up text-white"></i>
                <span className="text-white text-sm">{formatViews(Number.parseInt(likeCount || 0))}</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-full transition-colors">
                <i className="fas fa-thumbs-down text-white"></i>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-full transition-colors">
                <i className="fas fa-share text-white"></i>
                <span className="text-white text-sm">Share</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-full transition-colors">
                <i className="fas fa-download text-white"></i>
                <span className="text-white text-sm">Download</span>
              </button>
            </div>
          </div>

          {/* Channel Info */}
          <div className="flex items-center justify-between p-4 bg-gray-800 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center">
                <span className="text-white font-medium">{channelTitle?.charAt(0)?.toUpperCase()}</span>
              </div>
              <div>
                <h3 className="text-white font-medium">{channelTitle}</h3>
                <p className="text-gray-400 text-sm">1.2M subscribers</p>
              </div>
            </div>
            <button className="px-6 py-2 bg-youtube-red hover:bg-red-600 text-white rounded-full font-medium transition-colors">
              Subscribe
            </button>
          </div>

          {/* Description */}
          <div className="mt-4 p-4 bg-gray-800 rounded-lg">
            <div className="text-gray-300 text-sm">
              {showFullDescription ? (
                <div className="whitespace-pre-wrap">{description}</div>
              ) : (
                <div className="line-clamp-3">{description}</div>
              )}
            </div>
            <button
              onClick={() => setShowFullDescription(!showFullDescription)}
              className="text-gray-400 hover:text-white text-sm mt-2 font-medium"
            >
              {showFullDescription ? "Show less" : "Show more"}
            </button>
          </div>
        </div>

        {/* Comments Section Placeholder */}
        <div className="border-t border-gray-700 pt-6">
          <div className="flex items-center gap-4 mb-4">
            <h3 className="text-white text-lg font-medium">Comments</h3>
            <span className="text-gray-400 text-sm">1,234</span>
          </div>
          <div className="flex gap-3 mb-6">
            <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center">
              <span className="text-white text-sm">U</span>
            </div>
            <div className="flex-1">
              <input
                type="text"
                placeholder="Add a comment..."
                className="w-full bg-transparent border-b border-gray-600 text-white placeholder-gray-400 py-2 focus:outline-none focus:border-white"
              />
            </div>
          </div>
          <div className="text-gray-400 text-center py-8">Comments functionality coming soon...</div>
        </div>
      </div>

      {/* Suggested Videos Sidebar */}
      <div className="w-96 flex-shrink-0">
        <h3 className="text-white font-medium mb-4">Up next</h3>
        <div className="space-y-2">
          {suggestedVideos.map((video) => (
            <SuggestedVideoCard
              key={video.id.videoId || video.id}
              video={video}
              onClick={() => handleSuggestedVideoClick(video.id.videoId || video.id)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default VideoDetail
