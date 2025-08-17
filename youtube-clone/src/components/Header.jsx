
import { useState, useRef, useEffect } from "react"
import { useSelector, useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"
import { signOut } from "firebase/auth"
import { auth } from "../firebase/config"
import { clearUser } from "../store/slices/authSlice"
import { getUserInitials } from "../utils/authHelpers"
import UserDropdown from "./UserDropdown"

const Header = () => {
  const [searchQuery, setSearchQuery] = useState("")
  const [showUserDropdown, setShowUserDropdown] = useState(false)
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false)
  const { isAuthenticated, user } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const searchRef = useRef(null)
  const userMenuRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserDropdown(false)
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearchSuggestions(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`)
      setShowSearchSuggestions(false)
    }
  }

  const handleSignOut = async () => {
    try {
      await signOut(auth)
      dispatch(clearUser())
      navigate("/")
      setShowUserDropdown(false)
    } catch (error) {
      console.error("Error signing out:", error)
    }
  }

  const searchSuggestions = [
    "react tutorial",
    "javascript basics",
    "web development",
    "css animations",
    "node.js tutorial",
  ]

  return (
    <header className="flex items-center justify-between px-4 py-2 bg-youtube-dark border-b border-gray-700 sticky top-0 z-50">
      {/* Left Section - Logo and Menu */}
      <div className="flex items-center gap-4 min-w-0">
        <button className="p-2 hover:bg-gray-700 rounded-full transition-colors">
          <i className="fas fa-bars text-white text-lg"></i>
        </button>
        <div
          className="flex items-center gap-1 cursor-pointer hover:opacity-80 transition-opacity"
          onClick={() => navigate("/")}
        >
          <i className="fab fa-youtube text-youtube-red text-3xl"></i>
          <span className="text-white text-xl font-semibold hidden sm:block">YouTube</span>
        </div>
      </div>

      {/* Center Section - Search */}
      <div className="flex-1 max-w-2xl mx-4 relative" ref={searchRef}>
        <form onSubmit={handleSearch} className="flex">
          <div className="flex flex-1 relative">
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setShowSearchSuggestions(true)}
              className="flex-1 px-4 py-2 bg-youtube-gray border border-gray-600 rounded-l-full text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:bg-gray-900 transition-colors"
            />
            {showSearchSuggestions && searchQuery && (
              <div className="absolute top-full left-0 right-0 bg-gray-800 border border-gray-600 rounded-lg mt-1 shadow-lg z-10">
                {searchSuggestions
                  .filter((suggestion) => suggestion.toLowerCase().includes(searchQuery.toLowerCase()))
                  .map((suggestion, index) => (
                    <div
                      key={index}
                      className="px-4 py-2 hover:bg-gray-700 cursor-pointer text-white flex items-center gap-3"
                      onClick={() => {
                        setSearchQuery(suggestion)
                        setShowSearchSuggestions(false)
                        navigate(`/search?q=${encodeURIComponent(suggestion)}`)
                      }}
                    >
                      <i className="fas fa-search text-gray-400"></i>
                      <span>{suggestion}</span>
                    </div>
                  ))}
              </div>
            )}
            <button
              type="submit"
              className="px-6 py-2 bg-gray-600 border border-l-0 border-gray-600 rounded-r-full hover:bg-gray-500 transition-colors"
            >
              <i className="fas fa-search text-white"></i>
            </button>
          </div>
          <button type="button" className="ml-2 p-2 hover:bg-gray-700 rounded-full transition-colors">
            <i className="fas fa-microphone text-white"></i>
          </button>
        </form>
      </div>

      {/* Right Section - User Actions */}
      <div className="flex items-center gap-2">
        {isAuthenticated ? (
          <>
            <div className="hidden md:flex items-center gap-1">
              <button className="p-2 hover:bg-gray-700 rounded-full transition-colors group relative">
                <i className="fas fa-video text-white text-lg"></i>
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  Create
                </div>
              </button>
              <button className="p-2 hover:bg-gray-700 rounded-full transition-colors group relative">
                <i className="fas fa-bell text-white text-lg"></i>
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  Notifications
                </div>
              </button>
            </div>

            <div className="relative" ref={userMenuRef}>
              <button
                onClick={() => setShowUserDropdown(!showUserDropdown)}
                className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
              >
                <span className="text-white text-sm font-medium">{getUserInitials(user)}</span>
              </button>

              {showUserDropdown && (
                <UserDropdown user={user} onSignOut={handleSignOut} onClose={() => setShowUserDropdown(false)} />
              )}
            </div>
          </>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate("/login")}
              className="flex items-center gap-2 px-4 py-2 text-blue-400 border border-blue-400 rounded-full hover:bg-blue-400 hover:text-white transition-colors"
            >
              <i className="fas fa-user text-sm"></i>
              <span className="hidden sm:inline">Sign In</span>
            </button>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
