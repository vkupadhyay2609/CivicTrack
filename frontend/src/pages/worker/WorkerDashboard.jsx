
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import API from '../../services/api'

function WorkerDashboard() {
  const [complaints, setComplaints] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchDashboard()
  }, [])

  const fetchDashboard = async () => {
    try {
      const response = await API.get('complaints/worker/dashboard/')
      setComplaints(response.data)
    } catch (err) {
      setError('Unable to load worker dashboard.')
    } finally {
      setLoading(false)
    }
  }

  const totalComplaints = complaints.length

  const pendingComplaints = complaints.filter(
    complaint => complaint.status === 'ASSIGNED'
  ).length

  const inProgressComplaints = complaints.filter(
    complaint => complaint.status === 'IN_PROGRESS'
  ).length

  const resolvedComplaints = complaints.filter(
    complaint =>
      complaint.status === 'RESOLVED' ||
      complaint.status === 'CLOSED'
  ).length

  const getStatusStyle = (status) => {
    const styles = {
      ASSIGNED: 'bg-amber-50 text-amber-800 border-amber-200',
      IN_PROGRESS: 'bg-sky-50 text-sky-800 border-sky-200',
      RESOLVED: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      CLOSED: 'bg-slate-100 text-slate-700 border-slate-200',
      REJECTED: 'bg-red-50 text-red-800 border-red-200'
    }

    return styles[status] || 'bg-slate-100 text-slate-700 border-slate-200'
  }

  const statistics = [
    {
      label: 'Total Assigned',
      value: totalComplaints,
      description: 'All assigned complaints',
      accent: 'border-l-[#285b45]'
    },
    {
      label: 'Pending',
      value: pendingComplaints,
      description: 'Awaiting your action',
      accent: 'border-l-amber-500'
    },
    {
      label: 'In Progress',
      value: inProgressComplaints,
      description: 'Currently being handled',
      accent: 'border-l-sky-600'
    },
    {
      label: 'Resolved',
      value: resolvedComplaints,
      description: 'Successfully completed',
      accent: 'border-l-emerald-600'
    }
  ]

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto py-16 text-center">
        <div className="inline-block w-8 h-8 border-4 border-[#dce5dc] border-t-[#285b45] rounded-full animate-spin" />
        <p className="text-sm text-[#68766d] mt-4">
          Loading worker dashboard...
        </p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto border border-red-200 bg-red-50 p-5 text-red-700">
        {error}
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto pb-10">

      {/* Page Header */}
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#718077] mb-2">
          CivicTrack / Staff Portal
        </p>

        <h1 className="text-2xl sm:text-3xl font-bold text-[#263a32]">
          Worker Dashboard
        </h1>

        <p className="text-sm text-[#718077] mt-2">
          Manage your assigned civic complaints and monitor your work progress.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {statistics.map((stat) => (
          <div
            key={stat.label}
            className={`bg-white border border-[#e1e6df] border-l-4 ${stat.accent} p-5`}
          >
            <p className="text-sm font-medium text-[#718077]">
              {stat.label}
            </p>

            <h2 className="text-3xl font-bold text-[#263a32] mt-3">
              {stat.value}
            </h2>

            <p className="text-xs text-[#829087] mt-2">
              {stat.description}
            </p>
          </div>
        ))}
      </div>

      {/* Work Overview */}
      <div className="bg-[#173f38] text-white p-5 sm:p-7 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div>
            <p className="text-xs uppercase tracking-wider text-[#c5d8ca] font-semibold">
              Work Overview
            </p>

            <h2 className="text-xl font-semibold mt-2">
              Your contribution to the community
            </h2>

            <p className="text-sm text-[#d2e0d5] mt-2">
              Keep track of assigned issues and help improve public services.
            </p>
          </div>

          <Link
            to="/worker/complaints"
            className="inline-flex items-center justify-center px-5 py-3 bg-[#f4f5f1] text-[#285b45] text-sm font-semibold hover:bg-white transition-colors"
          >
            Manage Complaints →
          </Link>
        </div>
      </div>

      {/* Recent Complaints */}
      <section className="bg-white border border-[#e1e6df]">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-5 sm:px-7 py-5 border-b border-[#e8ece6]">
          <div>
            <h2 className="text-lg font-bold text-[#263a32]">
              Recent Assigned Complaints
            </h2>

            <p className="text-sm text-[#718077] mt-1">
              Your five most recent assigned complaints.
            </p>
          </div>

          <Link
            to="/worker/complaints"
            className="text-sm font-semibold text-[#35684f] hover:text-[#173f38]"
          >
            View All Complaints →
          </Link>
        </div>

        {complaints.length === 0 ? (

          <div className="px-6 py-14 text-center">
            <div className="w-12 h-12 mx-auto border border-[#dce5dc] bg-[#f4f6f2] flex items-center justify-center text-[#35684f] text-xl">
              —
            </div>

            <h3 className="text-base font-semibold text-[#34483d] mt-4">
              No complaints assigned
            </h3>

            <p className="text-sm text-[#829087] mt-2">
              New complaints assigned to you will appear here.
            </p>
          </div>

        ) : (

          <div className="overflow-x-auto">
            <table className="w-full text-left">

              <thead className="bg-[#f5f7f3] text-[#68766d] text-xs uppercase tracking-wide">
                <tr>
                  <th className="px-5 sm:px-7 py-4 font-semibold">
                    Complaint Number
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Title
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Status
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Submitted
                  </th>
                </tr>
              </thead>

              <tbody>
                {complaints.slice(0, 5).map((complaint) => (
                  <tr
                    key={complaint.id}
                    className="border-t border-[#edf0eb] hover:bg-[#fafbf8] transition-colors"
                  >
                    <td className="px-5 sm:px-7 py-4 whitespace-nowrap">
                      <Link
                        to={`/worker/complaints/${complaint.id}`}
                        className="text-sm font-semibold text-[#35684f] hover:text-[#173f38] hover:underline"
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
                      <span
                        className={`inline-flex px-3 py-1.5 text-xs font-semibold border ${getStatusStyle(complaint.status)}`}
                      >
                        {complaint.status.replaceAll('_', ' ')}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm text-[#718077] whitespace-nowrap">
                      {complaint.created_at
                        ? new Date(complaint.created_at).toLocaleDateString('en-IN')
                        : 'N/A'}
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

export default WorkerDashboard
