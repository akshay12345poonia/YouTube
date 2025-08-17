
const LikedVideos = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-white mb-6">Liked Videos</h1>
      <div className="text-center py-12">
        <i className="fas fa-thumbs-up text-gray-400 text-6xl mb-4"></i>
        <h2 className="text-xl font-medium text-white mb-2">No liked videos yet</h2>
        <p className="text-gray-400">Videos you like will appear here</p>
      </div>
    </div>
  )
}

export default LikedVideos
