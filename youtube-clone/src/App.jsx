
import { useEffect } from "react"
import { Routes, Route } from "react-router-dom"
import { useDispatch } from "react-redux"
import { onAuthStateChanged } from "firebase/auth"
import { auth } from "./firebase/config"
import { setUser, clearUser } from "./store/slices/authSlice"
import ErrorBoundary from "./components/ErrorBoundary"
import Header from "./components/Header"
import Sidebar from "./components/Sidebar"
import ProtectedRoute from "./components/ProtectedRoute"
import NotFound from "./components/NotFound"
import Home from "./pages/Home"
import VideoDetail from "./pages/VideoDetail"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import Explore from "./pages/Explore"
import Shorts from "./pages/Shorts"
import Subscriptions from "./pages/Subscriptions"
import Library from "./pages/Library"
import History from "./pages/History"
import WatchLater from "./pages/WatchLater"
import LikedVideos from "./pages/LikedVideos"
import Trending from "./pages/Trending"
import Music from "./pages/Music"
import Gaming from "./pages/Gaming"
import News from "./pages/News"
import Sports from "./pages/Sports"
import SearchResults from "./pages/SearchResults"

function App() {
  const dispatch = useDispatch()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        dispatch(
          setUser({
            uid: user.uid,
            email: user.email,
            displayName: user.displayName,
          }),
        )
      } else {
        dispatch(clearUser())
      }
    })

    return () => unsubscribe()
  }, [dispatch])

  return (
    <ErrorBoundary>
      <div className="flex flex-col h-screen bg-youtube-dark">
        <Header />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          <main className="flex-1 overflow-y-auto">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/video/:id" element={<VideoDetail />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/shorts" element={<Shorts />} />
              <Route path="/trending" element={<Trending />} />
              <Route path="/music" element={<Music />} />
              <Route path="/gaming" element={<Gaming />} />
              <Route path="/news" element={<News />} />
              <Route path="/sports" element={<Sports />} />
              <Route path="/search" element={<SearchResults />} />
              <Route
                path="/subscriptions"
                element={
                  <ProtectedRoute>
                    <Subscriptions />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/library"
                element={
                  <ProtectedRoute>
                    <Library />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/history"
                element={
                  <ProtectedRoute>
                    <History />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/watchlater"
                element={
                  <ProtectedRoute>
                    <WatchLater />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/liked"
                element={
                  <ProtectedRoute>
                    <LikedVideos />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
      </div>
    </ErrorBoundary>
  )
}

export default App
