
import { useState, useEffect } from 'react'
import API from '../../../services/api'
import { Link } from 'react-router-dom'

function AllComplaints() {
    const [complaints, setComplaints] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const [totalCount, setTotalCount] = useState(0)
    const [currentPage, setCurrentPage] = useState(1)
    const [hasNext, setHasNext] = useState(false)
    const [hasPrevious, setHasPrevious] = useState(false)

    const [searchInput, setSearchInput] = useState('')
    const [statusInput, setStatusInput] = useState('')
    const [priorityInput, setPriorityInput] = useState('')

    const [appliedSearch, setAppliedSearch] = useState('')
    const [appliedStatus, setAppliedStatus] = useState('')
    const [appliedPriority, setAppliedPriority] = useState('')

    useEffect(() => {
        fetchComplaints(currentPage)
    }, [currentPage, appliedSearch, appliedStatus, appliedPriority])

    const fetchComplaints = async (page) => {
        try {
            setLoading(true)
            setError('')

            const response = await API.get('complaints/', {
                params: {
                    page,
                    search: appliedSearch,
                    status: appliedStatus,
                    priority: appliedPriority
                }
            })

            const data = response.data.results || response.data

            setComplaints(data)
            setTotalCount(response.data.count ?? data.length)
            setHasNext(Boolean(response.data.next))
            setHasPrevious(Boolean(response.data.previous))

        } catch (error) {
            console.error('Complaints error:', error)
            setError('Unable to load complaints.')
        } finally {
            setLoading(false)
        }
    }

    const handleApplyFilters = (e) => {
        e.preventDefault()

        setCurrentPage(1)
        setAppliedSearch(searchInput.trim())
        setAppliedStatus(statusInput)
        setAppliedPriority(priorityInput)
    }

    const handleClearFilters = () => {
        setSearchInput('')
        setStatusInput('')
        setPriorityInput('')

        setCurrentPage(1)
        setAppliedSearch('')
        setAppliedStatus('')
        setAppliedPriority('')
    }

    const formatStatus = (status) => {
        return status?.replaceAll('_', ' ') || 'Unknown'
    }

    const getStatusStyle = (status) => {
        const styles = {
            SUBMITTED: 'bg-amber-50 text-amber-800 border-amber-200',
            UNDER_REVIEW: 'bg-blue-50 text-blue-800 border-blue-200',
            ASSIGNED: 'bg-indigo-50 text-indigo-800 border-indigo-200',
            IN_PROGRESS: 'bg-purple-50 text-purple-800 border-purple-200',
            RESOLVED: 'bg-emerald-50 text-emerald-800 border-emerald-200',
            CLOSED: 'bg-gray-100 text-gray-700 border-gray-200',
            REJECTED: 'bg-red-50 text-red-800 border-red-200'
        }

        return styles[status] || 'bg-gray-100 text-gray-700 border-gray-200'
    }

    const getPriorityStyle = (priority) => {
        const styles = {
            LOW: 'bg-slate-100 text-slate-700',
            MEDIUM: 'bg-blue-50 text-blue-800',
            HIGH: 'bg-orange-50 text-orange-800',
            CRITICAL: 'bg-red-50 text-red-800'
        }

        return styles[priority] || 'bg-gray-100 text-gray-700'
    }

    const inputClass =
        'w-full border border-[#dce3da] bg-[#fbfcfa] px-3 py-3 text-sm text-[#34483d] outline-none focus:border-[#35684f] focus:ring-1 focus:ring-[#35684f]'

    if (loading && complaints.length === 0) {
        return (
            <div className="bg-white border border-[#e3e7df] p-8">
                <p className="text-sm text-[#65756b]">
                    Loading complaints...
                </p>
            </div>
        )
    }

    if (error && complaints.length === 0) {
        return (
            <div className="border border-red-200 bg-red-50 p-5">
                <p className="text-sm text-red-700">{error}</p>
            </div>
        )
    }

    return (
        <div className="max-w-7xl mx-auto">

            {/* Page Header */}
            <div className="mb-7">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#66806f]">
                    Administration / Records
                </p>

                <h1 className="text-2xl font-bold text-[#263a32] mt-2">
                    All Complaints
                </h1>

                <p className="text-sm text-[#718077] mt-1">
                    Review, filter and monitor citizen complaints across departments.
                </p>
            </div>

            {/* Search and Filters */}
            <form
                onSubmit={handleApplyFilters}
                className="bg-white border border-[#e3e7df] p-5 sm:p-6"
            >
                <div className="flex items-center justify-between gap-3 mb-5">
                    <div>
                        <h2 className="text-base font-semibold text-[#263a32]">
                            Search and Filter
                        </h2>

                        <p className="text-xs text-[#849087] mt-1">
                            Narrow down records using the available filters.
                        </p>
                    </div>

                    <span className="hidden sm:block text-xs text-[#66806f] font-medium">
                        RECORD SEARCH
                    </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">

                    <div>
                        <label className="block text-xs font-semibold text-[#53645a] mb-2">
                            Search
                        </label>

                        <input
                            type="text"
                            value={searchInput}
                            onChange={(e) => setSearchInput(e.target.value)}
                            placeholder="Complaint number or title"
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-[#53645a] mb-2">
                            Complaint Status
                        </label>

                        <select
                            value={statusInput}
                            onChange={(e) => setStatusInput(e.target.value)}
                            className={inputClass}
                        >
                            <option value="">All Statuses</option>
                            <option value="SUBMITTED">Submitted</option>
                            <option value="UNDER_REVIEW">Under Review</option>
                            <option value="ASSIGNED">Assigned</option>
                            <option value="IN_PROGRESS">In Progress</option>
                            <option value="RESOLVED">Resolved</option>
                            <option value="CLOSED">Closed</option>
                            <option value="REJECTED">Rejected</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-[#53645a] mb-2">
                            Priority
                        </label>

                        <select
                            value={priorityInput}
                            onChange={(e) => setPriorityInput(e.target.value)}
                            className={inputClass}
                        >
                            <option value="">All Priorities</option>
                            <option value="LOW">Low</option>
                            <option value="MEDIUM">Medium</option>
                            <option value="HIGH">High</option>
                            <option value="CRITICAL">Critical</option>
                        </select>
                    </div>

                    <div className="flex items-end gap-2">
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 bg-[#285b45] text-white px-4 py-3 text-sm font-semibold hover:bg-[#173f38] transition disabled:opacity-50"
                        >
                            Apply Filters
                        </button>

                        <button
                            type="button"
                            onClick={handleClearFilters}
                            disabled={loading}
                            className="border border-[#dce3da] text-[#53645a] px-4 py-3 text-sm font-medium hover:bg-[#f4f6f2] transition disabled:opacity-50"
                        >
                            Clear
                        </button>
                    </div>

                </div>
            </form>

            {/* Complaints Table */}
            <section className="mt-6 bg-white border border-[#e3e7df] overflow-hidden">

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 p-5 sm:p-6 border-b border-[#e3e7df]">
                    <div>
                        <h2 className="text-base font-semibold text-[#263a32]">
                            Complaint Register
                        </h2>

                        <p className="text-xs text-[#849087] mt-1">
                            Official record of submitted citizen complaints.
                        </p>
                    </div>

                    <div className="text-sm text-[#53645a]">
                        Total Records: <span className="font-bold text-[#285b45]">{totalCount}</span>
                    </div>
                </div>

                {error && (
                    <p className="p-4 text-sm text-red-700 bg-red-50 border-b border-red-100">
                        {error}
                    </p>
                )}

                {loading && (
                    <p className="px-5 py-3 text-xs text-[#718077] bg-[#fafbf8]">
                        Updating complaint records...
                    </p>
                )}

                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[850px]">

                        <thead className="bg-[#f4f6f2] text-[#53645a] text-xs uppercase tracking-wide">
                            <tr>
                                <th className="px-5 py-4 font-semibold">Complaint No.</th>
                                <th className="px-5 py-4 font-semibold">Title</th>
                                <th className="px-5 py-4 font-semibold">Citizen</th>
                                <th className="px-5 py-4 font-semibold">Category</th>
                                <th className="px-5 py-4 font-semibold">Status</th>
                                <th className="px-5 py-4 font-semibold">Priority</th>
                                <th className="px-5 py-4 font-semibold">Action</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-[#edf0eb]">

                            {complaints.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="px-5 py-12 text-center">
                                        <p className="text-sm font-medium text-[#53645a]">
                                            No complaints found.
                                        </p>

                                        <p className="text-xs text-[#849087] mt-1">
                                            Try changing or clearing your filters.
                                        </p>
                                    </td>
                                </tr>
                            ) : (
                                complaints.map((complaint) => (
                                    <tr
                                        key={complaint.id}
                                        className="hover:bg-[#fafbf8] transition"
                                    >
                                        <td className="px-5 py-4">
                                            <span className="text-xs font-semibold text-[#35684f] whitespace-nowrap">
                                                {complaint.complaint_number}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <p className="text-sm font-medium text-[#34483d] max-w-[220px]">
                                                {complaint.title}
                                            </p>
                                        </td>

                                        <td className="px-5 py-4 text-sm text-[#53645a]">
                                            {complaint.citizen_username}
                                        </td>

                                        <td className="px-5 py-4 text-sm text-[#53645a]">
                                            {complaint.category_name}
                                        </td>

                                        <td className="px-5 py-4">
                                            <span className={`inline-block border px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${getStatusStyle(complaint.status)}`}>
                                                {formatStatus(complaint.status)}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <span className={`inline-block px-2.5 py-1 text-xs font-semibold ${getPriorityStyle(complaint.priority)}`}>
                                                {complaint.priority}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <Link
                                                to={`/admin/complaints/${complaint.id}`}
                                                className="text-sm font-semibold text-[#35684f] hover:text-[#173f38] underline underline-offset-4 whitespace-nowrap"
                                            >
                                                View Details
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            )}

                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 px-5 sm:px-6 py-5 border-t border-[#e3e7df]">

                    <p className="text-xs text-[#718077]">
                        Page <span className="font-semibold text-[#34483d]">{currentPage}</span>
                        {' '}·{' '}
                        <span className="font-semibold text-[#34483d]">{totalCount}</span>
                        {' '}total complaints
                    </p>

                    <div className="flex gap-2">
                        <button
                            onClick={() => setCurrentPage(prev => prev - 1)}
                            disabled={!hasPrevious || loading}
                            className="border border-[#dce3da] px-4 py-2 text-sm font-medium text-[#53645a] hover:bg-[#f4f6f2] disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            Previous
                        </button>

                        <button
                            onClick={() => setCurrentPage(prev => prev + 1)}
                            disabled={!hasNext || loading}
                            className="bg-[#285b45] px-4 py-2 text-sm font-medium text-white hover:bg-[#173f38] disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            Next
                        </button>
                    </div>

                </div>
            </section>
        </div>
    )
}

export default AllComplaints
