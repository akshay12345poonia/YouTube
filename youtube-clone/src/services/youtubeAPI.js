import axios from "axios"

const API_KEY = "AIzaSyCpzOAxDy2AKZ-fNCFch-2cwn2jYpDOFJk"
const BASE_URL = "https://www.googleapis.com/youtube/v3"

const api = axios.create({
  baseURL: BASE_URL,
  params: {
    key: API_KEY,
  },
})

export const fetchVideosFromAPI = async () => {
  try {
    const response = await api.get("/videos", {
      params: {
        part: "snippet,statistics",
        chart: "mostPopular",
        regionCode: "US",
        maxResults: 50,
      },
    })
    return response.data.items
  } catch (error) {
    console.error("Error fetching videos:", error)
    throw error
  }
}

export const fetchVideoDetailsFromAPI = async (videoId) => {
  try {
    const response = await api.get("/videos", {
      params: {
        part: "snippet,statistics",
        id: videoId,
      },
    })
    return response.data.items[0]
  } catch (error) {
    console.error("Error fetching video details:", error)
    throw error
  }
}

export const searchVideosFromAPI = async (query) => {
  try {
    const response = await api.get("/search", {
      params: {
        part: "snippet",
        q: query,
        type: "video",
        maxResults: 20,
      },
    })
    return response.data.items
  } catch (error) {
    console.error("Error searching videos:", error)
    throw error
  }
}
