
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import API from '../../../services/api'

function WorkHistory() {

    const [history, setHistory] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        fetchHistory()
    }, [])

    const fetchHistory = async () => {
        try {
            const response = await API.get('complaints/worker/history/')
            setHistory(response.data)
        } catch (err) {
            setError(
                err.response?.data?.error ||
                'Unable to load work history.'
            )
        } finally {
            setLoading(false)
        }
    }

    const formatDate = (date) => {
        if (!date) return 'N/A'

        return new Date(date).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        })
    }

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

    const getPriorityStyle = (priority) => {
        const styles = {
            LOW: 'text-slate-600',
            MEDIUM: 'text-blue-700',
            HIGH: 'text-orange-700',
            CRITICAL: 'text-red-700'
        }

        return styles[priority] || 'text-slate-700'
    }

    if (loading) {
        return (
            <div className="p-6 md:p-8 text-sm text-slate-500">
                Loading work history...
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
                    Worker Portal / Records
                </p>

                <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#263a32]">
                    Work History
                </h1>

                <p className="mt-2 text-sm text-[#68766d]">
                    Review your current and previous complaint assignments.
                </p>

            </div>

            {/* SUMMARY */}
            <div className="mb-6 border border-[#e1e6de] border-l-4 border-l-[#35684f] bg-white px-5 py-4">

                <p className="text-xs font-semibold uppercase tracking-wider text-[#718077]">
                    Total Assignments
                </p>

                <p className="mt-1 text-3xl font-bold text-[#244b38]">
                    {history.length}
                </p>

            </div>

            {/* HISTORY RECORDS */}
            {history.length === 0 ? (

                <div className="border border-[#e1e6de] bg-white px-6 py-16 text-center">

                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center border border-[#e1e6de] bg-[#f4f6f2] text-[#557260]">
                        <span className="text-xl">—</span>
                    </div>

                    <h2 className="text-lg font-semibold text-[#34483d]">
                        No Work History
                    </h2>

                    <p className="mt-2 text-sm text-[#78847b]">
                        You have not received any complaint assignments yet.
                    </p>

                </div>

            ) : (

                <div className="space-y-5">

                    {history.map((item) => {

                        const assignment = item.assignment
                        const complaint = item.complaint

                        return (

                            <div
                                key={assignment.id}
                                className="border border-[#e1e6de] bg-white"
                            >

                                {/* RECORD HEADER */}
                                <div className="flex flex-col gap-4 border-b border-[#e7ebe4] px-5 py-5 md:flex-row md:items-start md:justify-between md:px-6">

                                    <div className="min-w-0">

                                        <p className="text-xs font-semibold uppercase tracking-wider text-[#557260]">
                                            Complaint Reference
                                        </p>

                                        <p className="mt-1 text-sm font-bold text-[#285b45]">
                                            {complaint.complaint_number}
                                        </p>

                                        <h2 className="mt-2 text-lg font-bold text-[#263a32]">
                                            {complaint.title}
                                        </h2>

                                        <p className="mt-2 text-sm text-[#78847b]">
                                            {complaint.location}
                                        </p>

                                    </div>

                                    <span className={`inline-block w-fit whitespace-nowrap border px-3 py-1.5 text-xs font-semibold ${getStatusStyle(complaint.status)}`}>
                                        {complaint.status?.replaceAll('_', ' ')}
                                    </span>

                                </div>

                                {/* RECORD INFORMATION */}
                                <div className="grid grid-cols-1 gap-5 px-5 py-5 sm:grid-cols-2 lg:grid-cols-4 md:px-6">

                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-[#879188]">
                                            Department
                                        </p>

                                        <p className="mt-2 text-sm font-medium text-[#34483d]">
                                            {complaint.department_name || 'N/A'}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-[#879188]">
                                            Category
                                        </p>

                                        <p className="mt-2 text-sm font-medium text-[#34483d]">
                                            {complaint.category_name || 'N/A'}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-[#879188]">
                                            Priority
                                        </p>

                                        <p className={`mt-2 text-sm font-semibold ${getPriorityStyle(complaint.priority)}`}>
                                            {complaint.priority}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-[#879188]">
                                            Assigned Date
                                        </p>

                                        <p className="mt-2 text-sm font-medium text-[#34483d]">
                                            {formatDate(assignment.assigned_at)}
                                        </p>
                                    </div>

                                </div>

                                {/* RECORD FOOTER */}
                                <div className="flex flex-col gap-3 border-t border-[#edf0eb] bg-[#fafbf8] px-5 py-4 sm:flex-row sm:items-center sm:justify-between md:px-6">

                                    <p className="text-xs font-medium text-[#68766d]">
                                        {assignment.is_current
                                            ? 'Current assignment'
                                            : 'Previous assignment'}
                                    </p>

                                    <Link
                                        to={`/worker/complaints/${complaint.id}`}
                                        className="text-sm font-semibold text-[#285b45] hover:text-[#173f38] hover:underline"
                                    >
                                        View Complaint →
                                    </Link>

                                </div>

                            </div>

                        )
                    })}

                </div>

            )}

        </div>
    )
}

export default WorkHistory
