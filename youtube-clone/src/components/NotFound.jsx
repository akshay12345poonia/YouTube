
import { useNavigate } from "react-router-dom"

const NotFound = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-youtube-dark flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <i className="fab fa-youtube text-youtube-red text-8xl mb-6"></i>
        <h1 className="text-6xl font-bold text-white mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-white mb-4">Page Not Found</h2>
        <p className="text-gray-400 mb-8">The page you're looking for doesn't exist or has been moved.</p>
        <div className="space-y-3">
          <button
            onClick={() => navigate("/")}
            className="block w-full px-6 py-3 bg-youtube-red hover:bg-red-600 text-white rounded-full font-medium transition-colors"
          >
            Go to Home
          </button>
          <button
            onClick={() => navigate(-1)}
            className="block w-full px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-full font-medium transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  )
}

export default NotFound
