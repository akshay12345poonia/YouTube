// Mock authentication functions to replace Firebase auth
export const signInUser = async (email, password) => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // Mock validation
  if (email && password) {
    return {
      user: {
        uid: "demo-user-123",
        email: email,
        displayName: email.split("@")[0],
      },
      error: null,
    }
  }

  return { user: null, error: "Invalid email or password" }
}

// Mock user creation
export const createUser = async (email, password, displayName) => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  if (email && password) {
    return {
      user: {
        uid: `user-${Date.now()}`,
        email: email,
        displayName: displayName || email.split("@")[0],
      },
      error: null,
    }
  }

  return { user: null, error: "Failed to create user" }
}

// Mock sign out
export const signOutUser = async () => {
  await new Promise((resolve) => setTimeout(resolve, 500))
  return { error: null }
}

// Mock password reset
export const resetPassword = async (email) => {
  await new Promise((resolve) => setTimeout(resolve, 1000))
  return { error: null }
}

// Mock current user
export const getCurrentUser = () => {
  return {
    uid: "demo-user-123",
    email: "demo@youtube.com",
    displayName: "Demo User",
  }
}
