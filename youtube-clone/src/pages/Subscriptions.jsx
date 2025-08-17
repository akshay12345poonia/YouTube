"use client"

import { useSelector } from "react-redux"

const Subscriptions = () => {
  const { user } = useSelector((state) => state.auth)

  const subscriptionChannels = [
    { name: "Tech Channel", subscribers: "1.2M", videos: 245, avatar: "T" },
    { name: "Music World", subscribers: "850K", videos: 189, avatar: "M" },
    { name: "Gaming Hub", subscribers: "2.1M", videos: 567, avatar: "G" },
    { name: "News Today", subscribers: "500K", videos: 1234, avatar: "N" },
  ]

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-white mb-6">Subscriptions</h1>

      <div className="grid gap-4">
        {subscriptionChannels.map((channel, index) => (
          <div
            key={index}
            className="flex items-center gap-4 p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors cursor-pointer"
          >
            <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center">
              <span className="text-white text-xl font-medium">{channel.avatar}</span>
            </div>
            <div className="flex-1">
              <h3 className="text-white font-medium text-lg">{channel.name}</h3>
              <p className="text-gray-400 text-sm">
                {channel.subscribers} subscribers • {channel.videos} videos
              </p>
            </div>
            <button className="px-4 py-2 bg-gray-600 hover:bg-gray-500 text-white rounded-full transition-colors">
              Subscribed
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Subscriptions
