import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { fetchVideosFromAPI, fetchVideoDetailsFromAPI, searchVideosFromAPI } from "../../services/youtubeAPI"

// Async thunks
export const fetchVideos = createAsyncThunk("videos/fetchVideos", async () => {
  const response = await fetchVideosFromAPI()
  return response
})

export const fetchVideoDetails = createAsyncThunk("videos/fetchVideoDetails", async (videoId) => {
  const response = await fetchVideoDetailsFromAPI(videoId)
  return response
})

export const fetchSuggestedVideos = createAsyncThunk("videos/fetchSuggestedVideos", async (query) => {
  const response = await searchVideosFromAPI(query)
  return response
})

const initialState = {
  videosList: [],
  currentVideo: null,
  suggestedVideos: [],
  loading: false,
  error: null,
}

const videosSlice = createSlice({
  name: "videos",
  initialState,
  reducers: {
    setCurrentVideo: (state, action) => {
      state.currentVideo = action.payload
    },
    clearCurrentVideo: (state) => {
      state.currentVideo = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch videos
      .addCase(fetchVideos.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchVideos.fulfilled, (state, action) => {
        state.loading = false
        state.videosList = action.payload
      })
      .addCase(fetchVideos.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      // Fetch video details
      .addCase(fetchVideoDetails.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchVideoDetails.fulfilled, (state, action) => {
        state.loading = false
        state.currentVideo = action.payload
      })
      .addCase(fetchVideoDetails.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      // Fetch suggested videos
      .addCase(fetchSuggestedVideos.fulfilled, (state, action) => {
        state.suggestedVideos = action.payload
      })
  },
})

export const { setCurrentVideo, clearCurrentVideo } = videosSlice.actions
export default videosSlice.reducer
