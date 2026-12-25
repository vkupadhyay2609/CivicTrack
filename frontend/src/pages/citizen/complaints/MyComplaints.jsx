
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  FileText,
  MapPin,
  Calendar,
  ArrowRight,
  AlertCircle
} from 'lucide-react'
import API from '../../../services/api'

function MyComplaints() {

  const [complaints, setComplaints] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchComplaints()
  }, [])

  const fetchComplaints = async () => {
    try {
      const response = await API.get('complaints/')
      const data = response.data.results || response.data

      setComplaints(data)
    } catch (error) {
      console.error('Complaint error:', error)
      setError('Unable to load complaints. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const getStatusStyle = (status) => {
    const styles = {
      SUBMITTED: 'bg-blue-50 text-blue-700',
      UNDER_REVIEW: 'bg-amber-50 text-amber-700',
      ASSIGNED: 'bg-violet-50 text-violet-700',
      IN_PROGRESS: 'bg-orange-50 text-orange-700',
      RESOLVED: 'bg-emerald-50 text-emerald-700',
      CLOSED: 'bg-slate-100 text-slate-600',
      REJECTED: 'bg-red-50 text-red-700',
    }

    return styles[status] || 'bg-slate-100 text-slate-600'
  }

  const getPriorityStyle = (priority) => {
    const styles = {
      LOW: 'text-emerald-700',
      MEDIUM: 'text-amber-700',
      HIGH: 'text-orange-700',
      CRITICAL: 'text-red-700',
    }

    return styles[priority] || 'text-slate-600'
  }

  const formatLabel = (value) => {
    if (!value) return 'N/A'

    return value
      .replaceAll('_', ' ')
      .toLowerCase()
      .replace(/\b\w/g, (char) => char.toUpperCase())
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
      <div className="py-16 text-center text-[#64746a]">
        Loading your complaints...
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 p-5 rounded-md">
        {error}
      </div>
    )
  }

  return (
    <div className="space-y-7">

      {/* Page Heading */}
      <section className="flex flex-col sm:flex-row justify-between sm:items-center gap-5">

        <div>
          <p className="text-sm font-semibold text-[#668071] uppercase tracking-wider">
            Citizen Services
          </p>

          <h1 className="text-3xl font-semibold text-[#263a32] mt-2">
            My Complaints
          </h1>

          <p className="text-[#758078] mt-2">
            Track the progress of issues reported by you.
          </p>
        </div>

        <Link
          to="/citizen/report"
          className="inline-flex items-center justify-center gap-2 bg-[#285b45] text-white px-5 py-3 rounded-md hover:bg-[#1e4937] transition font-medium"
        >
          <span className="text-xl leading-none">+</span>
          Report an Issue
        </Link>

      </section>

      {/* Complaint Summary */}
      <section className="bg-white border border-[#e3e7df] border-l-4 border-l-[#477b62] p-5 flex items-center gap-4">

        <div className="w-12 h-12 bg-[#eaf1e9] flex items-center justify-center text-[#35684f]">
          <FileText size={23} />
        </div>

        <div>
          <p className="text-sm text-[#77837a]">
            Total Complaints Submitted
          </p>

          <h2 className="text-2xl font-semibold text-[#263a32] mt-1">
            {complaints.length}
          </h2>
        </div>

      </section>

      {/* Empty State */}
      {complaints.length === 0 ? (

        <div className="bg-white border border-[#e3e7df] p-12 text-center">

          <AlertCircle className="mx-auto text-[#9baa9e] mb-4" size={42} />

          <h2 className="text-xl font-semibold text-[#34483d]">
            No Complaints Yet
          </h2>

          <p className="text-[#879188] mt-2">
            You haven't submitted any complaints yet.
          </p>

          <Link
            to="/citizen/report"
            className="inline-block mt-6 bg-[#285b45] text-white px-6 py-3 rounded-md hover:bg-[#1e4937] transition"
          >
            Report Your First Issue
          </Link>

        </div>

      ) : (

        /* Complaint List */
        <section className="space-y-4">

          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-[#34483d]">
              Submitted Issues
            </h2>

            <span className="text-xs text-[#879188]">
              {complaints.length} record(s)
            </span>
          </div>

          {complaints.map((complaint) => (

            <article
              key={complaint.id}
              className="bg-white border border-[#e3e7df] hover:border-[#b8cbbd] transition"
            >

              {/* Complaint Header */}
              <div className="px-5 md:px-6 py-5">

                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">

                  <div className="min-w-0">

                    <p className="text-xs font-semibold uppercase tracking-wider text-[#668071]">
                      {complaint.complaint_number}
                    </p>

                    <h2 className="text-lg font-semibold text-[#263a32] mt-2">
                      {complaint.title}
                    </h2>

                  </div>

                  <div className="flex flex-wrap items-center gap-2">

                    <span className={`px-3 py-1 text-xs font-semibold rounded-sm ${getStatusStyle(complaint.status)}`}>
                      {formatLabel(complaint.status)}
                    </span>

                    <span className={`px-2 py-1 text-xs font-bold ${getPriorityStyle(complaint.priority)}`}>
                      {formatLabel(complaint.priority)} Priority
                    </span>

                  </div>

                </div>

                {/* Description */}
                <p className="text-sm text-[#68766d] mt-5 leading-relaxed">
                  {complaint.description}
                </p>

                {/* Complaint Information */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">

                  <div className="flex items-start gap-3">

                    <MapPin size={17} className="text-[#668071] mt-0.5 shrink-0" />

                    <div>
                      <p className="text-xs text-[#929b94]">
                        Reported Location
                      </p>

                      <p className="text-sm text-[#46564d] mt-1">
                        {complaint.location || 'N/A'}
                      </p>
                    </div>

                  </div>

                  <div className="flex items-start gap-3">

                    <Calendar size={17} className="text-[#668071] mt-0.5 shrink-0" />

                    <div>
                      <p className="text-xs text-[#929b94]">
                        Submission Date
                      </p>

                      <p className="text-sm text-[#46564d] mt-1">
                        {formatDate(complaint.created_at)}
                      </p>
                    </div>

                  </div>

                </div>

              </div>

              {/* Complaint Footer */}
              <div className="border-t border-[#edf0eb] bg-[#fafbf8] px-5 md:px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

                <p className="text-xs text-[#879188]">
                  Last updated: {formatDate(complaint.updated_at)}
                </p>

                <Link
                  to={`/citizen/complaints/${complaint.id}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#35684f] hover:text-[#1e4937] transition"
                >
                  View Complaint Details
                  <ArrowRight size={16} />
                </Link>

              </div>

            </article>

          ))}

        </section>

      )}

    </div>
  )
}

export default MyComplaints
