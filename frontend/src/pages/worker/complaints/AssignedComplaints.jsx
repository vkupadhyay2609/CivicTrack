
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import API from '../../../services/api'

function AssignedComplaints() {

  const [complaints, setComplaints] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {

    const fetchComplaints = async () => {

      try {
        const response = await API.get('complaints/')

        setComplaints(response.data.results)

      } catch (err) {
        console.error(err)
        setError('Unable to load assigned complaints.')
      } finally {
        setLoading(false)
      }

    }

    fetchComplaints()

  }, [])

  const getStatusStyle = (status) => {
    const styles = {
      ASSIGNED: 'bg-blue-50 text-blue-800 border-blue-200',
      IN_PROGRESS: 'bg-amber-50 text-amber-800 border-amber-200',
      RESOLVED: 'bg-green-50 text-green-800 border-green-200',
      CLOSED: 'bg-slate-100 text-slate-700 border-slate-200',
    }

    return styles[status] || 'bg-slate-100 text-slate-700 border-slate-200'
  }

  const getPriorityStyle = (priority) => {
    const styles = {
      LOW: 'bg-slate-100 text-slate-700',
      MEDIUM: 'bg-blue-50 text-blue-800',
      HIGH: 'bg-orange-50 text-orange-800',
      CRITICAL: 'bg-red-50 text-red-800',
    }

    return styles[priority] || 'bg-slate-100 text-slate-700'
  }

  if (loading) {
    return (
      <div className="p-6 md:p-8 text-sm text-slate-500">
        Loading assigned complaints...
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

      {/* Page heading */}
      <div className="mb-8 border-b border-[#dfe5dc] pb-6">

        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#557260]">
          Worker Portal / Complaints
        </p>

        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#263a32]">
          Assigned Complaints
        </h1>

        <p className="mt-2 text-sm text-[#68766d]">
          Review complaints assigned to you and monitor their current status.
        </p>

      </div>

      {/* Complaint summary */}
      <div className="mb-6 border border-[#e1e6de] border-l-4 border-l-[#35684f] bg-white px-5 py-4">

        <p className="text-xs font-semibold uppercase tracking-wider text-[#718077]">
          Total Assigned Complaints
        </p>

        <p className="mt-1 text-3xl font-bold text-[#244b38]">
          {complaints.length}
        </p>

      </div>

      {/* Complaints table */}
      <div className="overflow-hidden border border-[#e1e6de] bg-white">

        <div className="border-b border-[#e7ebe4] px-5 py-5 md:px-6">

          <h2 className="text-lg font-bold text-[#263a32]">
            My Assigned Complaints
          </h2>

          <p className="mt-1 text-sm text-[#78847b]">
            Complaints currently available in your work queue.
          </p>

        </div>

        {complaints.length === 0 ? (

          <div className="px-6 py-16 text-center">

            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center border border-[#e1e6de] bg-[#f4f6f2] text-[#557260]">
              <span className="text-xl">✓</span>
            </div>

            <h3 className="text-base font-semibold text-[#34483d]">
              No assigned complaints
            </h3>

            <p className="mt-2 text-sm text-[#78847b]">
              No complaints have been assigned to you yet.
            </p>

          </div>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full min-w-[650px] text-left">

              <thead className="bg-[#f7f8f5]">

                <tr className="border-b border-[#e5e9e2] text-xs font-semibold uppercase tracking-wider text-[#68766d]">

                  <th className="px-5 py-4 md:px-6">
                    Complaint Number
                  </th>

                  <th className="px-5 py-4">
                    Complaint Title
                  </th>

                  <th className="px-5 py-4">
                    Status
                  </th>

                  <th className="px-5 py-4">
                    Priority
                  </th>

                  <th className="px-5 py-4 text-right">
                    Action
                  </th>

                </tr>

              </thead>

              <tbody>

                {complaints.map((complaint) => (

                  <tr
                    key={complaint.id}
                    className="border-b border-[#edf0eb] last:border-0 hover:bg-[#fafbf8]"
                  >

                    <td className="whitespace-nowrap px-5 py-4 md:px-6">

                      <Link
                        to={`/worker/complaints/${complaint.id}`}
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

                    <td className="px-5 py-4">

                      <span className={`inline-block px-2.5 py-1 text-xs font-semibold ${getPriorityStyle(complaint.priority)}`}>
                        {complaint.priority}
                      </span>

                    </td>

                    <td className="px-5 py-4 text-right">

                      <Link
                        to={`/worker/complaints/${complaint.id}`}
                        className="whitespace-nowrap text-sm font-semibold text-[#285b45] hover:text-[#173f38] hover:underline"
                      >
                        View Details →
                      </Link>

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

export default AssignedComplaints
