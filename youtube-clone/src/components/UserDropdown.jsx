
import { useNavigate } from "react-router-dom"
import { getUserDisplayName, getUserInitials } from "../utils/authHelpers"

const UserDropdown = ({ user, onSignOut, onClose }) => {
  const navigate = useNavigate()

  const handleNavigation = (path) => {
    navigate(path)
    onClose()
  }

  const menuItems = [
    { icon: "fas fa-user", label: "Your channel", action: () => handleNavigation("/channel") },
    { icon: "fas fa-cog", label: "Settings", action: () => handleNavigation("/settings") },
    { icon: "fas fa-question-circle", label: "Help", action: () => handleNavigation("/help") },
    { icon: "fas fa-comment", label: "Send feedback", action: () => handleNavigation("/feedback") },
  ]

  return (
    <div className="absolute right-0 top-full mt-2 w-64 bg-gray-800 border border-gray-600 rounded-lg shadow-lg z-50">
      {/* User Info */}
      <div className="p-4 border-b border-gray-600">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
            <span className="text-white font-medium">{getUserInitials(user)}</span>
          </div>
          <div>
            <p className="text-white font-medium">{getUserDisplayName(user)}</p>
            <p className="text-gray-400 text-sm">{user?.email}</p>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="py-2">
        {menuItems.map((item, index) => (
          <button
            key={index}
            onClick={item.action}
            className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-700 transition-colors text-left"
          >
            <i className={`${item.icon} text-white text-sm w-4`}></i>
            <span className="text-white text-sm">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Sign Out */}
      <div className="border-t border-gray-600 py-2">
        <button
          onClick={onSignOut}
          className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-700 transition-colors text-left"
        >
          <i className="fas fa-sign-out-alt text-white text-sm w-4"></i>
          <span className="text-white text-sm">Sign out</span>
        </button>
      </div>
    </div>
  )
}

export default UserDropdown
