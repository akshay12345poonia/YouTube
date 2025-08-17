import { initializeApp } from "firebase/app"
import { getDatabase } from "firebase/database"

const firebaseConfig = {
  databaseURL: "https://fir-49f9d-default-rtdb.firebaseio.com/youtube.json",
}

const app = initializeApp(firebaseConfig)
export const database = getDatabase(app)

export const auth = {
  currentUser: {
    uid: "demo-user-123",
    email: "demo@youtube.com",
    displayName: "Demo User",
  },
  onAuthStateChanged: () => {},
  signOut: () => Promise.resolve(),
}

export default app
