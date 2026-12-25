
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import API from '../../services/api'

function CitizenDashboard() {

  const [dashboard, setDashboard] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {

    const fetchDashboard = async () => {
      try {
        const response = await API.get('complaints/citizen/dashboard/')
        setDashboard(response.data)
      } catch (err) {
        console.error(err)
        setError('Unable to load dashboard.')
      } finally {
        setLoading(false)
      }
    }

    fetchDashboard()

  }, [])

  const getStatusStyle = (status) => {
    const styles = {
      SUBMITTED: 'bg-blue-50 text-blue-700',
      UNDER_REVIEW: 'bg-amber-50 text-amber-700',
      ASSIGNED: 'bg-violet-50 text-violet-700',
      IN_PROGRESS: 'bg-orange-50 text-orange-700',
      RESOLVED: 'bg-emerald-50 text-emerald-700',
      CLOSED: 'bg-slate-100 text-slate-600',
      REJECTED: 'bg-red-50 text-red-700'
    }

    return styles[status] || 'bg-slate-100 text-slate-600'
  }

  const getPriorityStyle = (priority) => {
    const styles = {
      LOW: 'text-emerald-700',
      MEDIUM: 'text-amber-700',
      HIGH: 'text-orange-700',
      CRITICAL: 'text-red-700'
    }

    return styles[priority] || 'text-slate-600'
  }

  const formatDate = (date) => {
    if (!date) return 'N/A'

    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  }

  if (loading) {
    return (
      <div className="py-12 text-center text-[#64746a]">
        Loading dashboard...
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-5 border border-red-200 bg-red-50 text-red-700 rounded-md">
        {error}
      </div>
    )
  }

  const stats = [
    {
      title: 'Total Complaints',
      value: dashboard.total_complaints,
      description: 'All complaints submitted',
      accent: 'border-l-[#477b62]'
    },
    {
      title: 'Pending',
      value: dashboard.pending_complaints,
      description: 'Awaiting action',
      accent: 'border-l-[#c59b43]'
    },
    {
      title: 'In Progress',
      value: dashboard.in_progress_complaints,
      description: 'Currently being addressed',
      accent: 'border-l-[#b87942]'
    },
    {
      title: 'Resolved',
      value: dashboard.resolved_complaints,
      description: 'Successfully addressed',
      accent: 'border-l-[#438568]'
    }
  ]

  return (
    <div className="space-y-8">

      {/* Page Heading */}
      <section className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

        <div>
          <p className="text-sm font-semibold text-[#668071] uppercase tracking-wider">
            Citizen Services
          </p>

          <h1 className="text-3xl font-semibold text-[#263a32] mt-2">
            My Dashboard
          </h1>

          <p className="text-[#758078] mt-2">
            Track your complaints and stay informed about their progress.
          </p>
        </div>

        <Link
          to="/citizen/report"
          className="inline-flex items-center justify-center gap-2 bg-[#285b45] text-white px-5 py-3 rounded-md font-medium hover:bg-[#1e4937] transition"
        >
          <span className="text-xl leading-none">+</span>
          Report an Issue
        </Link>

      </section>

      {/* Statistics */}
      <section>

        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-[#34483d]">
            Complaint Overview
          </h2>

          <span className="text-xs text-[#879188]">
            Your activity summary
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

          {stats.map((stat) => (

            <div
              key={stat.title}
              className={`bg-white border border-[#e3e7df] border-l-4 ${stat.accent} p-5`}
            >

              <p className="text-sm font-medium text-[#77837a]">
                {stat.title}
              </p>

              <h3 className="text-3xl font-semibold text-[#263a32] mt-3">
                {stat.value ?? 0}
              </h3>

              <p className="text-xs text-[#929b94] mt-2">
                {stat.description}
              </p>

            </div>

          ))}

        </div>

      </section>

      {/* Recent Complaints */}
      <section className="bg-white border border-[#e3e7df]">

        <div className="px-5 md:px-6 py-5 border-b border-[#e8ebe5] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

          <div>
            <h2 className="text-lg font-semibold text-[#263a32]">
              Recent Complaints
            </h2>

            <p className="text-sm text-[#879188] mt-1">
              Latest issues reported by you
            </p>
          </div>

          <Link
            to="/citizen/complaints"
            className="text-sm font-semibold text-[#35684f] hover:text-[#1e4937]"
          >
            View all complaints →
          </Link>

        </div>

        {dashboard.recent_complaints.length === 0 ? (

          <div className="py-14 px-5 text-center">

            <div className="text-3xl text-[#9baa9e] mb-3">
              ▤
            </div>

            <h3 className="font-semibold text-[#34483d]">
              No complaints yet
            </h3>

            <p className="text-sm text-[#879188] mt-2">
              When you report an issue, it will appear here.
            </p>

            <Link
              to="/citizen/report"
              className="inline-block mt-5 text-sm font-semibold text-[#35684f] hover:underline"
            >
              Submit your first complaint →
            </Link>

          </div>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead className="bg-[#f7f8f5]">

                <tr className="text-xs uppercase tracking-wider text-[#77837a]">

                  <th className="px-5 py-4 font-semibold">
                    Complaint ID
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Issue
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Status
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Priority
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Submitted
                  </th>

                </tr>

              </thead>

              <tbody>

                {dashboard.recent_complaints.map((complaint) => (

                  <tr
                    key={complaint.id}
                    className="border-t border-[#edf0eb] hover:bg-[#fafbf8] transition"
                  >

                    <td className="px-5 py-4 whitespace-nowrap">

                      <Link
                        to={`/citizen/complaints/${complaint.id}`}
                        className="text-sm font-semibold text-[#35684f] hover:underline"
                      >
                        {complaint.complaint_number}
                      </Link>

                    </td>

                    <td className="px-5 py-4 min-w-[180px]">

                      <p className="text-sm font-medium text-[#34483d]">
                        {complaint.title}
                      </p>

                    </td>

                    <td className="px-5 py-4 whitespace-nowrap">

                      <span className={`inline-block px-2.5 py-1 text-xs font-semibold rounded-sm ${getStatusStyle(complaint.status)}`}>
                        {complaint.status?.replaceAll('_', ' ')}
                      </span>

                    </td>

                    <td className="px-5 py-4 whitespace-nowrap">

                      <span className={`text-xs font-semibold ${getPriorityStyle(complaint.priority)}`}>
                        {complaint.priority}
                      </span>

                    </td>

                    <td className="px-5 py-4 text-sm text-[#77837a] whitespace-nowrap">
                      {formatDate(complaint.created_at)}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </section>

    </div>
  )
}

export default CitizenDashboard
