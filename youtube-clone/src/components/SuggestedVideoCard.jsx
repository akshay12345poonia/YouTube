
import { formatTimeAgo } from "../utils/formatters"

const SuggestedVideoCard = ({ video, onClick }) => {
  const {
    snippet: { title, channelTitle, publishedAt, thumbnails },
  } = video

  return (
    <div className="flex gap-2 p-2 hover:bg-gray-800 rounded-lg cursor-pointer transition-colors" onClick={onClick}>
      {/* Thumbnail */}
      <div className="relative flex-shrink-0">
        <img
          src={thumbnails?.medium?.url || thumbnails?.default?.url}
          alt={title}
          className="w-40 aspect-video object-cover rounded-lg"
        />
        {/* Duration overlay */}
        <div className="absolute bottom-1 right-1 bg-black bg-opacity-80 text-white text-xs px-1 py-0.5 rounded">
          8:32
        </div>
      </div>

      {/* Video Info */}
      <div className="flex-1 min-w-0">
        <h4 className="text-white text-sm font-medium line-clamp-2 mb-1 hover:text-gray-200">{title}</h4>
        <p className="text-gray-400 text-xs mb-1 hover:text-white">{channelTitle}</p>
        <div className="flex items-center gap-1 text-gray-400 text-xs">
          <span>125K views</span>
          <span>•</span>
          <span>{formatTimeAgo(publishedAt)}</span>
        </div>
      </div>
    </div>
  )
}

export default SuggestedVideoCard
