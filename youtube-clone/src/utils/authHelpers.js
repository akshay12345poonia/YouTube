// Helper function to get user initials
export const getUserInitials = (user) => {
  if (user?.displayName) {
    return user.displayName
      .split(" ")
      .map((name) => name.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }
  if (user?.email) {
    return user.email.charAt(0).toUpperCase()
  }
  return "U"
}

// Helper function to get user display name
export const getUserDisplayName = (user) => {
  return user?.displayName || user?.email || "User"
}

// Helper function to format auth errors
export const formatAuthError = (errorCode) => {
  switch (errorCode) {
    case "auth/user-not-found":
      return "No account found with this email address"
    case "auth/wrong-password":
      return "Incorrect password"
    case "auth/email-already-in-use":
      return "An account with this email already exists"
    case "auth/weak-password":
      return "Password should be at least 6 characters"
    case "auth/invalid-email":
      return "Invalid email address"
    case "auth/too-many-requests":
      return "Too many failed attempts. Please try again later"
    default:
      return "An error occurred. Please try again"
  }
}
