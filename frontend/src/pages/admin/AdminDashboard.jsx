
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import API from '../../services/api'

function AdminDashboard() {

  const [dashboard, setDashboard] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchDashboard()
  }, [])

  const fetchDashboard = async () => {
    try {
      const response = await API.get('complaints/admin/dashboard/')
      setDashboard(response.data)
    } catch (err) {
      console.error(err)
      setError('Unable to load admin dashboard.')
    } finally {
      setLoading(false)
    }
  }

  const stats = [
    {
      title: 'Total Complaints',
      value: dashboard?.total_complaints,
      accent: 'border-l-[#285b45]',
      color: 'text-[#244b38]'
    },
    {
      title: 'Submitted',
      value: dashboard?.submitted,
      accent: 'border-l-blue-500',
      color: 'text-blue-700'
    },
    {
      title: 'Under Review',
      value: dashboard?.under_review,
      accent: 'border-l-purple-500',
      color: 'text-purple-700'
    },
    {
      title: 'Assigned',
      value: dashboard?.assigned,
      accent: 'border-l-indigo-500',
      color: 'text-indigo-700'
    },
    {
      title: 'In Progress',
      value: dashboard?.in_progress,
      accent: 'border-l-amber-500',
      color: 'text-amber-700'
    },
    {
      title: 'Resolved',
      value: dashboard?.resolved,
      accent: 'border-l-green-600',
      color: 'text-green-700'
    },
    {
      title: 'Closed',
      value: dashboard?.closed,
      accent: 'border-l-slate-400',
      color: 'text-slate-700'
    },
    {
      title: 'Rejected',
      value: dashboard?.rejected,
      accent: 'border-l-red-500',
      color: 'text-red-700'
    }
  ]

  const getStatusStyle = (status) => {
    const styles = {
      SUBMITTED: 'bg-blue-50 text-blue-800 border-blue-200',
      UNDER_REVIEW: 'bg-purple-50 text-purple-800 border-purple-200',
      ASSIGNED: 'bg-indigo-50 text-indigo-800 border-indigo-200',
      IN_PROGRESS: 'bg-amber-50 text-amber-800 border-amber-200',
      RESOLVED: 'bg-green-50 text-green-800 border-green-200',
      CLOSED: 'bg-slate-100 text-slate-700 border-slate-200',
      REJECTED: 'bg-red-50 text-red-800 border-red-200'
    }

    return styles[status] || 'bg-slate-100 text-slate-700 border-slate-200'
  }

  const formatDate = (date) => {
    if (!date) return 'N/A'

    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }

  if (loading) {
    return (
      <div className="p-6 md:p-8 text-sm text-slate-500">
        Loading admin dashboard...
      </div>
    )
  }

  if (error) {
    return (
      <div className="m-6 md:m-8 border border-red-200 bg-red-50 p-4 text-sm text-red-700">
        {error}
      </div>
    )
  }

  return (
    <div className="min-h-full bg-[#f4f5f1] p-5 md:p-8">

      {/* PAGE HEADING */}
      <div className="mb-8 border-b border-[#dfe5dc] pb-6">

        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#557260]">
          CivicTrack / Administration
        </p>

        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#263a32]">
          Admin Dashboard
        </h1>

        <p className="mt-2 text-sm text-[#68766d]">
          Monitor civic complaints and oversee their progress across departments.
        </p>

      </div>

      {/* STATISTICS */}
      <div className="mb-8">

        <div className="mb-4">
          <h2 className="text-lg font-bold text-[#263a32]">
            Complaint Overview
          </h2>

          <p className="mt-1 text-sm text-[#78847b]">
            Current complaint distribution by status.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {stats.map((stat) => (

            <div
              key={stat.title}
              className={`border border-[#e1e6de] border-l-4 ${stat.accent} bg-white px-5 py-5`}
            >

              <p className="text-sm font-medium text-[#718077]">
                {stat.title}
              </p>

              <h3 className={`mt-2 text-3xl font-bold ${stat.color}`}>
                {stat.value ?? 0}
              </h3>

            </div>

          ))}

        </div>

      </div>

      {/* RECENT COMPLAINTS */}
      <div className="border border-[#e1e6de] bg-white">

        <div className="flex flex-col gap-3 border-b border-[#e7ebe4] px-5 py-5 sm:flex-row sm:items-center sm:justify-between md:px-6">

          <div>
            <h2 className="text-lg font-bold text-[#263a32]">
              Recent Complaints
            </h2>

            <p className="mt-1 text-sm text-[#78847b]">
              Latest complaints received by CivicTrack.
            </p>
          </div>

          <Link
            to="/admin/complaints"
            className="w-fit text-sm font-semibold text-[#285b45] hover:text-[#173f38] hover:underline"
          >
            View All Complaints →
          </Link>

        </div>

        {!dashboard.recent_complaints || dashboard.recent_complaints.length === 0 ? (

          <div className="px-6 py-14 text-center">

            <h3 className="text-base font-semibold text-[#34483d]">
              No complaints available
            </h3>

            <p className="mt-2 text-sm text-[#78847b]">
              New complaints will appear here when citizens submit them.
            </p>

          </div>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full min-w-[750px] text-left">

              <thead className="bg-[#f7f8f5]">

                <tr className="border-b border-[#e5e9e2] text-xs font-semibold uppercase tracking-wider text-[#68766d]">

                  <th className="px-5 py-4 md:px-6">
                    Complaint Number
                  </th>

                  <th className="px-5 py-4">
                    Title
                  </th>

                  <th className="px-5 py-4">
                    Status
                  </th>

                  <th className="px-5 py-4">
                    Priority
                  </th>

                  <th className="px-5 py-4">
                    Date Received
                  </th>

                </tr>

              </thead>

              <tbody>

                {dashboard.recent_complaints.map((complaint) => (

                  <tr
                    key={complaint.id}
                    className="border-b border-[#edf0eb] last:border-0 hover:bg-[#fafbf8]"
                  >

                    <td className="whitespace-nowrap px-5 py-4 md:px-6">

                      <Link
                        to={`/admin/complaints/${complaint.id}`}
                        className="text-sm font-semibold text-[#285b45] hover:text-[#173f38] hover:underline"
                      >
                        {complaint.complaint_number}
                      </Link>

                    </td>

                    <td className="max-w-xs px-5 py-4 text-sm font-medium text-[#34483d]">
                      {complaint.title}
                    </td>

                    <td className="px-5 py-4">

                      <span className={`inline-block whitespace-nowrap border px-2.5 py-1 text-xs font-semibold ${getStatusStyle(complaint.status)}`}>
                        {complaint.status.replaceAll('_', ' ')}
                      </span>

                    </td>

                    <td className="px-5 py-4 text-sm font-semibold text-[#526158]">
                      {complaint.priority}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-sm text-[#68766d]">
                      {formatDate(complaint.created_at)}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>
  )
}

export default AdminDashboard
