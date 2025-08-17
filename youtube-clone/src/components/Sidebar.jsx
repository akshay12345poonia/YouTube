
import { useState } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { useSelector } from "react-redux"

const Sidebar = () => {
  const [isExpanded, setIsExpanded] = useState(true)
  const navigate = useNavigate()
  const location = useLocation()
  const { isAuthenticated } = useSelector((state) => state.auth)

  const mainMenuItems = [
    { icon: "fas fa-home", label: "Home", path: "/" },
    { icon: "fas fa-compass", label: "Explore", path: "/explore" },
    { icon: "fas fa-play", label: "Shorts", path: "/shorts" },
    { icon: "fas fa-tv", label: "Subscriptions", path: "/subscriptions" },
  ]

  const libraryItems = [
    { icon: "fas fa-folder", label: "Library", path: "/library" },
    { icon: "fas fa-history", label: "History", path: "/history" },
    { icon: "fas fa-clock", label: "Watch Later", path: "/watchlater" },
    { icon: "fas fa-thumbs-up", label: "Liked Videos", path: "/liked" },
    { icon: "fas fa-list", label: "Playlists", path: "/playlists" },
  ]

  const trendingItems = [
    { icon: "fas fa-fire", label: "Trending", path: "/trending" },
    { icon: "fas fa-music", label: "Music", path: "/music" },
    { icon: "fas fa-gamepad", label: "Gaming", path: "/gaming" },
    { icon: "fas fa-newspaper", label: "News", path: "/news" },
    { icon: "fas fa-trophy", label: "Sports", path: "/sports" },
  ]

  const subscriptionChannels = [
    { name: "Tech Channel", avatar: "T", subscribers: "1.2M" },
    { name: "Music World", avatar: "M", subscribers: "850K" },
    { name: "Gaming Hub", avatar: "G", subscribers: "2.1M" },
    { name: "News Today", avatar: "N", subscribers: "500K" },
  ]

  const isActive = (path) => location.pathname === path

  const MenuItem = ({ item, isActive }) => (
    <div
      onClick={() => navigate(item.path)}
      className={`flex items-center gap-6 px-3 py-2 rounded-lg cursor-pointer transition-colors ${
        isActive ? "bg-gray-700" : "hover:bg-gray-700"
      }`}
    >
      <i className={`${item.icon} text-white text-xl w-6 text-center`}></i>
      {isExpanded && <span className="text-white text-sm font-medium">{item.label}</span>}
    </div>
  )

  return (
    <aside
      className={`bg-youtube-dark border-r border-gray-700 transition-all duration-300 overflow-y-auto scrollbar-hide ${
        isExpanded ? "w-60" : "w-16"
      }`}
    >
      <div className="p-2">
        {/* Main Navigation */}
        <div className="mb-4">
          {mainMenuItems.map((item) => (
            <MenuItem key={item.path} item={item} isActive={isActive(item.path)} />
          ))}
        </div>

        {isExpanded && (
          <>
            {/* Divider */}
            <div className="border-t border-gray-700 my-4"></div>

            {/* Library Section - Only show if authenticated */}
            {isAuthenticated && (
              <div className="mb-4">
                <h3 className="text-white text-sm font-medium px-3 mb-2">Library</h3>
                {libraryItems.map((item) => (
                  <MenuItem key={item.path} item={item} isActive={isActive(item.path)} />
                ))}
              </div>
            )}

            {/* Divider */}
            <div className="border-t border-gray-700 my-4"></div>

            <div className="mb-4">
              <h3 className="text-white text-sm font-medium px-3 mb-2">Explore</h3>
              {trendingItems.map((item) => (
                <MenuItem key={item.path} item={item} isActive={isActive(item.path)} />
              ))}
            </div>

            {/* Divider */}
            <div className="border-t border-gray-700 my-4"></div>

            {/* Subscriptions */}
            <div className="mb-4">
              <h3 className="text-white text-sm font-medium px-3 mb-2">Subscriptions</h3>
              {isAuthenticated ? (
                <div className="space-y-1">
                  {subscriptionChannels.map((channel, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 px-3 py-2 hover:bg-gray-700 rounded-lg cursor-pointer transition-colors"
                    >
                      <div className="w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-xs font-medium">{channel.avatar}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm font-medium truncate">{channel.name}</p>
                        <p className="text-gray-400 text-xs">{channel.subscribers} subscribers</p>
                      </div>
                    </div>
                  ))}
                  <div className="px-3 py-2">
                    <button className="text-gray-400 hover:text-white text-sm transition-colors">Show more</button>
                  </div>
                </div>
              ) : (
                <div className="px-3 py-2">
                  <p className="text-gray-400 text-sm mb-2">Sign in to see your subscriptions</p>
                  <button
                    onClick={() => navigate("/login")}
                    className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors"
                  >
                    Sign in
                  </button>
                </div>
              )}
            </div>

            <div className="border-t border-gray-700 my-4"></div>
            <div className="mb-4">
              <h3 className="text-white text-sm font-medium px-3 mb-2">More from YouTube</h3>
              <MenuItem item={{ icon: "fab fa-youtube", label: "YouTube Premium", path: "/premium" }} />
              <MenuItem item={{ icon: "fas fa-film", label: "YouTube Movies", path: "/movies" }} />
              <MenuItem item={{ icon: "fas fa-broadcast-tower", label: "YouTube TV", path: "/tv" }} />
            </div>

            {/* Footer Links */}
            <div className="border-t border-gray-700 pt-4 pb-8">
              <div className="px-3 space-y-2">
                <div className="flex flex-wrap gap-2 text-xs text-gray-400">
                  <a href="#" className="hover:text-white">
                    About
                  </a>
                  <a href="#" className="hover:text-white">
                    Press
                  </a>
                  <a href="#" className="hover:text-white">
                    Copyright
                  </a>
                  <a href="#" className="hover:text-white">
                    Contact us
                  </a>
                </div>
                <div className="flex flex-wrap gap-2 text-xs text-gray-400">
                  <a href="#" className="hover:text-white">
                    Creators
                  </a>
                  <a href="#" className="hover:text-white">
                    Advertise
                  </a>
                  <a href="#" className="hover:text-white">
                    Developers
                  </a>
                </div>
                <div className="flex flex-wrap gap-2 text-xs text-gray-400">
                  <a href="#" className="hover:text-white">
                    Terms
                  </a>
                  <a href="#" className="hover:text-white">
                    Privacy
                  </a>
                  <a href="#" className="hover:text-white">
                    Policy & Safety
                  </a>
                </div>
                <p className="text-xs text-gray-500 mt-4">© 2024 YouTube Clone</p>
              </div>
            </div>
          </>
        )}
      </div>

      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="absolute top-4 -right-3 w-6 h-6 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center transition-colors border border-gray-600"
      >
        <i className={`fas ${isExpanded ? "fa-chevron-left" : "fa-chevron-right"} text-white text-xs`}></i>
      </button>
    </aside>
  )
}

export default Sidebar
