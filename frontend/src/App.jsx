import { useEffect, useState } from "react"
import axios from "axios"

function App() {

  const [formData, setFormData] = useState({
    username: "",
    platform: "",
    text: "",
  })

  const [result, setResult] = useState(null)
  const [history, setHistory] = useState([])
  const [reviewQueue, setReviewQueue] = useState([])
  const [filter, setFilter] = useState("ALL")

  useEffect(() => {
    fetchHistory()
    fetchReviewQueue()
  }, [])

  const fetchHistory = async () => {

    try {

      const response = await axios.get(
        "http://localhost:8080/moderation"
      )

      setHistory(response.data)

    } catch (error) {

      console.error(error)
    }
  }

  const fetchReviewQueue = async () => {

    try {

      const response = await axios.get(
        "http://localhost:8080/moderation/review"
      )

      setReviewQueue(response.data)

    } catch (error) {

      console.error(error)
    }
  }

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      const response = await axios.post(
        "http://localhost:8080/moderation",
        formData
      )

      setResult(response.data)

      fetchHistory()
      fetchReviewQueue()

      setFormData({
        username: "",
        platform: "",
        text: "",
      })

    } catch (error) {

      console.error(error)
    }
  }

  const getStatusColor = (status) => {

    if (status === "ALLOW") return "text-green-400"
    if (status === "BLOCK") return "text-red-400"

    return "text-yellow-400"
  }

  const filteredHistory = filter === "ALL"
    ? history
    : history.filter(item => item.status === filter)

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold mb-2">
          AI Content Moderation Pipeline
        </h1>

        <p className="text-slate-400 mb-10">
          Hybrid moderation using Local Rules + Gemini AI
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">

          <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800">

            <p className="text-slate-400 mb-2">
              Total Moderated
            </p>

            <h2 className="text-3xl font-bold">
              {history.length}
            </h2>

          </div>

          <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800">

            <p className="text-slate-400 mb-2">
              Allowed
            </p>

            <h2 className="text-3xl font-bold text-green-400">
              {history.filter(item => item.status === "ALLOW").length}
            </h2>

          </div>

          <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800">

            <p className="text-slate-400 mb-2">
              Blocked
            </p>

            <h2 className="text-3xl font-bold text-red-400">
              {history.filter(item => item.status === "BLOCK").length}
            </h2>

          </div>

          <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800">

            <p className="text-slate-400 mb-2">
              Review Queue
            </p>

            <h2 className="text-3xl font-bold text-yellow-400">
              {reviewQueue.length}
            </h2>

          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">

          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">

            <h2 className="text-2xl font-semibold mb-6">
              Moderate Content
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

              <input
                type="text"
                name="username"
                placeholder="Username"
                value={formData.username}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none"
                required
              />

              <input
                type="text"
                name="platform"
                placeholder="Platform"
                value={formData.platform}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none"
                required
              />

              <textarea
                name="text"
                placeholder="Enter content..."
                rows="5"
                value={formData.text}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none"
                required
              />

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 transition-all p-3 rounded-lg font-semibold"
              >
                Moderate Content
              </button>

            </form>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">

            <h2 className="text-2xl font-semibold mb-6">
              Moderation Result
            </h2>

            <div className="bg-slate-800 p-5 rounded-xl min-h-[150px]">

              {
                result ? (
                  <>
                    <p className="mb-4">
                      <span className="font-semibold">Status:</span>

                      <span className={`ml-2 font-bold ${getStatusColor(result.status)}`}>
                        {result.status}
                      </span>
                    </p>

                    <p>
                      <span className="font-semibold">Reason:</span>

                      <span className="ml-2 text-slate-300">
                        {result.reason}
                      </span>
                    </p>
                  </>
                ) : (
                  <p className="text-slate-400">
                    No moderation performed yet
                  </p>
                )
              }

            </div>

          </div>

        </div>

        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 mb-10">

          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">

            <h2 className="text-2xl font-semibold">
              Moderation History
            </h2>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="mt-4 md:mt-0 bg-slate-800 border border-slate-700 p-2 rounded-lg"
            >
              <option value="ALL">All</option>
              <option value="ALLOW">Allow</option>
              <option value="BLOCK">Block</option>
              <option value="REVIEW">Review</option>
            </select>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="border-b border-slate-700 text-left">

                  <th className="p-3">Username</th>
                  <th className="p-3">Platform</th>
                  <th className="p-3">Content</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Reason</th>

                </tr>

              </thead>

              <tbody>

                {
                  filteredHistory.map((item) => (

                    <tr
                      key={item.id}
                      className="border-b border-slate-800 hover:bg-slate-800/50 transition-all"
                    >

                      <td className="p-3">{item.username}</td>

                      <td className="p-3">{item.platform}</td>

                      <td className="p-3 max-w-xs truncate">
                        {item.text}
                      </td>

                      <td className={`p-3 font-semibold ${getStatusColor(item.status)}`}>
                        {item.status}
                      </td>

                      <td className="p-3 text-slate-300">
                        {item.moderationReason}
                      </td>

                    </tr>
                  ))
                }

              </tbody>

            </table>

          </div>

        </div>

        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">

          <h2 className="text-2xl font-semibold mb-6 text-yellow-400">
            Human Review Queue
          </h2>

          {
            reviewQueue.length === 0 ? (

              <p className="text-slate-400">
                No content pending human review.
              </p>

            ) : (

              <div className="space-y-4">

                {
                  reviewQueue.map((item) => (

                    <div
                      key={item.id}
                      className="bg-slate-800 p-5 rounded-xl border border-yellow-500/30"
                    >

                      <div className="flex justify-between mb-3">

                        <p className="font-semibold">
                          {item.username}
                        </p>

                        <span className="text-yellow-400 font-bold">
                          REVIEW
                        </span>

                      </div>

                      <p className="text-slate-300 mb-3">
                        {item.text}
                      </p>

                      <p className="text-sm text-slate-400">
                        Platform: {item.platform}
                      </p>

                    </div>
                  ))
                }

              </div>

            )
          }

        </div>

      </div>

    </div>
  )
}

export default App