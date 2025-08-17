
import { useNavigate } from "react-router-dom"
import { formatViews, formatTimeAgo } from "../utils/formatters"

const VideoCard = ({ video }) => {
  const navigate = useNavigate()

  const handleVideoClick = () => {
    navigate(`/video/${video.id}`)
  }

  const {
    snippet: { title, channelTitle, publishedAt, thumbnails },
    statistics: { viewCount },
  } = video

  return (
    <div className="cursor-pointer group transition-all duration-200 hover:scale-[1.02]" onClick={handleVideoClick}>
      {/* Thumbnail */}
      <div className="relative mb-3 overflow-hidden rounded-lg">
        <img
          src={thumbnails.medium?.url || thumbnails.default?.url}
          alt={title}
          className="w-full aspect-video object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        {/* Duration overlay */}
        <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-1.5 py-0.5 rounded font-medium">
          {Math.floor(Math.random() * 20) + 1}:
          {Math.floor(Math.random() * 60)
            .toString()
            .padStart(2, "0")}
        </div>
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-200"></div>
      </div>

      {/* Video Info */}
      <div className="flex gap-3">
        {/* Channel Avatar */}
        <div className="flex-shrink-0">
          <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <span className="text-sm font-medium text-white">{channelTitle?.charAt(0)?.toUpperCase() || "?"}</span>
          </div>
        </div>

        {/* Video Details */}
        <div className="flex-1 min-w-0">
          <h3 className="text-white text-sm font-medium line-clamp-2 mb-1 group-hover:text-gray-200 transition-colors">
            {title}
          </h3>
          <p className="text-gray-400 text-xs mb-1 hover:text-white cursor-pointer transition-colors">{channelTitle}</p>
          <div className="flex items-center gap-1 text-gray-400 text-xs">
            <span>{formatViews(Number.parseInt(viewCount))}</span>
            <span>•</span>
            <span>{formatTimeAgo(publishedAt)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VideoCard
