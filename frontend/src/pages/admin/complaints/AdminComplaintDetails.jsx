
import { useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import API from '../../../services/api'

function AdminComplaintDetails() {
    const { id } = useParams()

    const [complaint, setComplaint] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const [newStatus, setNewStatus] = useState('')
    const [remarks, setRemarks] = useState('')
    const [updating, setUpdating] = useState(false)
    const [statusMessage, setStatusMessage] = useState('')
    const [statusError, setStatusError] = useState('')

    const [history, setHistory] = useState([])

    const [workers, setWorkers] = useState([])
    const [selectedWorker, setSelectedWorker] = useState('')
    const [assigning, setAssigning] = useState(false)
    const [assignMessage, setAssignMessage] = useState('')
    const [assignError, setAssignError] = useState('')

    const [selectedPriority, setSelectedPriority] = useState('')
    const [updatingPriority, setUpdatingPriority] = useState(false)
    const [priorityError, setPriorityError] = useState('')
    const [prioritySuccess, setPrioritySuccess] = useState('')

    const priorities = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']

    const allowedStatuses = {
        SUBMITTED: ['UNDER_REVIEW'],
        UNDER_REVIEW: ['REJECTED'],
        RESOLVED: ['CLOSED'],
        REJECTED: ['UNDER_REVIEW'],
    }

    const formatStatus = (status) => {
        return status?.replaceAll('_', ' ') || 'Unknown'
    }

    const formatDate = (date) => {
        return date ? new Date(date).toLocaleString() : 'Date unavailable'
    }

    const getImageUrl = (imagePath) => {
        if (!imagePath) return ''

        if (imagePath.startsWith('http')) {
            return imagePath
        }

        return `http://127.0.0.1:8000${imagePath}`
    }

    const getStatusStyle = (status) => {
        const styles = {
            SUBMITTED: 'bg-amber-50 text-amber-800 border-amber-200',
            UNDER_REVIEW: 'bg-blue-50 text-blue-800 border-blue-200',
            ASSIGNED: 'bg-indigo-50 text-indigo-800 border-indigo-200',
            IN_PROGRESS: 'bg-purple-50 text-purple-800 border-purple-200',
            RESOLVED: 'bg-emerald-50 text-emerald-800 border-emerald-200',
            CLOSED: 'bg-gray-100 text-gray-700 border-gray-200',
            REJECTED: 'bg-red-50 text-red-800 border-red-200',
        }

        return styles[status] || 'bg-gray-100 text-gray-700 border-gray-200'
    }

    const getPriorityStyle = (priority) => {
        const styles = {
            LOW: 'bg-slate-100 text-slate-700',
            MEDIUM: 'bg-blue-50 text-blue-800',
            HIGH: 'bg-orange-50 text-orange-800',
            CRITICAL: 'bg-red-50 text-red-800',
        }

        return styles[priority] || 'bg-gray-100 text-gray-700'
    }

    const fetchComplaint = async () => {
        try {
            setLoading(true)
            setError('')

            const response = await API.get(`complaints/${id}/`)

            setComplaint(response.data)
            setSelectedPriority(response.data.priority)
        } catch (error) {
            console.error('Complaint details error:', error)
            setError('Unable to load complaint details.')
        } finally {
            setLoading(false)
        }
    }

    const fetchHistory = async () => {
        try {
            const response = await API.get(`complaints/${id}/history/`)
            const data = response.data.results || response.data

            setHistory(data)
        } catch (error) {
            console.error('History error:', error)
        }
    }

    const fetchWorkers = async () => {
        try {
            const response = await API.get('auth/workers/')

            const activeWorkers = response.data.filter(
                (worker) => worker.is_active
            )

            setWorkers(activeWorkers)
        } catch (error) {
            console.error('Workers error:', error)
        }
    }

    useEffect(() => {
        fetchComplaint()
        fetchHistory()
        fetchWorkers()
    }, [id])

    const handleStatusUpdate = async (e) => {
        e.preventDefault()

        if (!newStatus) {
            setStatusError('Please select a status.')
            return
        }

        try {
            setUpdating(true)
            setStatusError('')
            setStatusMessage('')

            const response = await API.patch(
                `complaints/${id}/status/`,
                {
                    status: newStatus,
                    remarks: remarks
                }
            )

            setStatusMessage(
                response.data.message || 'Status updated successfully.'
            )

            setNewStatus('')
            setRemarks('')

            await fetchComplaint()
            await fetchHistory()
        } catch (error) {
            console.error('Status update error:', error)

            setStatusError(
                error.response?.data?.error ||
                'Unable to update complaint status.'
            )
        } finally {
            setUpdating(false)
        }
    }

    const handlePriorityUpdate = async (e) => {
        e.preventDefault()

        if (!selectedPriority) {
            setPriorityError('Please select a priority.')
            return
        }

        if (selectedPriority === complaint.priority) {
            setPriorityError('Please select a different priority.')
            return
        }

        try {
            setUpdatingPriority(true)
            setPriorityError('')
            setPrioritySuccess('')

            const response = await API.patch(
                `complaints/${id}/priority/`,
                {
                    priority: selectedPriority
                }
            )

            setPrioritySuccess(
                response.data.message ||
                'Complaint priority updated successfully.'
            )

            await fetchComplaint()
        } catch (error) {
            console.error('Priority update error:', error)

            setPriorityError(
                error.response?.data?.priority?.[0] ||
                error.response?.data?.error ||
                'Unable to update complaint priority.'
            )
        } finally {
            setUpdatingPriority(false)
        }
    }

    const handleAssignWorker = async (e) => {
        e.preventDefault()

        if (!selectedWorker) {
            setAssignError('Please select a worker.')
            return
        }

        try {
            setAssigning(true)
            setAssignError('')
            setAssignMessage('')

            const response = await API.post(
                'complaints/assign/',
                {
                    complaint: complaint.id,
                    worker: Number(selectedWorker)
                }
            )

            setAssignMessage(
                response.data.message || 'Complaint assigned successfully.'
            )

            setSelectedWorker('')

            await fetchComplaint()
            await fetchHistory()
        } catch (error) {
            console.error('Assignment error:', error)

            setAssignError(
                error.response?.data?.error ||
                'Unable to assign complaint.'
            )
        } finally {
            setAssigning(false)
        }
    }

    if (loading) {
        return (
            <div className="max-w-6xl mx-auto">
                <div className="bg-white border border-[#e3e7df] p-8">
                    <p className="text-sm text-[#65756b]">
                        Loading complaint details...
                    </p>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="max-w-6xl mx-auto">
                <div className="border border-red-200 bg-red-50 p-5">
                    <p className="text-sm text-red-700">{error}</p>
                </div>
            </div>
        )
    }

    if (!complaint) {
        return <p className="text-[#65756b]">Complaint not found.</p>
    }

    const canAssignWorker = [
        'SUBMITTED',
        'UNDER_REVIEW',
        'ASSIGNED'
    ].includes(complaint.status)

    const beforeImages = (complaint.images || []).filter(
        (image) => image.image_type === 'BEFORE'
    )

    const afterImages = (complaint.images || []).filter(
        (image) => image.image_type === 'AFTER'
    )

    const SectionHeading = ({ eyebrow, title, description }) => (
        <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#66806f]">
                {eyebrow}
            </p>
            <h2 className="text-lg font-semibold text-[#263a32] mt-1">
                {title}
            </h2>
            {description && (
                <p className="text-sm text-[#718077] mt-1">
                    {description}
                </p>
            )}
        </div>
    )

    const Field = ({ label, value }) => (
        <div className="border-b border-[#edf0eb] pb-3">
            <p className="text-xs font-medium uppercase tracking-wide text-[#849087]">
                {label}
            </p>
            <p className="text-sm font-medium text-[#34483d] mt-1">
                {value || 'Not provided'}
            </p>
        </div>
    )

    const inputClass =
        'w-full border border-[#dce3da] bg-[#fbfcfa] px-3 py-3 text-sm text-[#34483d] outline-none focus:border-[#35684f] focus:ring-1 focus:ring-[#35684f]'

    const buttonClass =
        'inline-flex items-center justify-center bg-[#285b45] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#173f38] disabled:cursor-not-allowed disabled:opacity-50'

    const messageClass = (type) => {
        if (type === 'error') {
            return 'border border-red-200 bg-red-50 text-red-700'
        }

        return 'border border-emerald-200 bg-emerald-50 text-emerald-800'
    }

    return (
        <div className="max-w-6xl mx-auto space-y-6">

            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#66806f]">
                        Administration / Complaints
                    </p>

                    <h1 className="text-2xl font-bold text-[#263a32] mt-2">
                        Complaint Details
                    </h1>

                    <p className="text-sm text-[#718077] mt-1">
                        Review complaint information and manage its progress.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <span className={`border px-3 py-1.5 text-xs font-semibold ${getStatusStyle(complaint.status)}`}>
                        {formatStatus(complaint.status)}
                    </span>

                    <span className={`px-3 py-1.5 text-xs font-semibold ${getPriorityStyle(complaint.priority)}`}>
                        {complaint.priority}
                    </span>
                </div>
            </div>

            {/* Complaint Information */}
            <section className="bg-white border border-[#e3e7df] p-5 sm:p-7">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 border-b border-[#edf0eb] pb-5">
                    <div>
                        <p className="text-xs font-semibold tracking-wider text-[#35684f]">
                            {complaint.complaint_number}
                        </p>

                        <h2 className="text-xl font-bold text-[#263a32] mt-2">
                            {complaint.title}
                        </h2>
                    </div>

                    <span className="text-xs text-[#849087]">
                        Complaint record
                    </span>
                </div>

                <div className="py-5">
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#849087] mb-2">
                        Description
                    </p>

                    <p className="text-sm leading-7 text-[#53645a] whitespace-pre-line">
                        {complaint.description}
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5 border-t border-[#edf0eb] pt-5">
                    <Field label="Citizen" value={complaint.citizen_username} />
                    <Field label="Category" value={complaint.category_name} />
                    <Field label="Location" value={complaint.location} />
                    <Field label="Current Status" value={formatStatus(complaint.status)} />
                    <Field label="Priority" value={complaint.priority} />
                    <Field label="Assigned Worker" value={complaint.assigned_to_username || 'Not Assigned'} />
                </div>
            </section>

            {/* Evidence Gallery */}
            <section className="bg-white border border-[#e3e7df] p-5 sm:p-7">
                <SectionHeading
                    eyebrow="Supporting documents"
                    title="Complaint Evidence"
                    description="Images submitted by the citizen and uploaded by the assigned worker."
                />

                {/* Before Images */}
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-1 h-5 bg-[#35684f]" />
                        <h3 className="text-sm font-semibold text-[#34483d]">
                            Before Images
                        </h3>
                        <span className="text-xs text-[#849087]">
                            ({beforeImages.length})
                        </span>
                    </div>

                    {beforeImages.length === 0 ? (
                        <div className="border border-dashed border-[#dce3da] bg-[#fafbf8] p-6">
                            <p className="text-sm text-[#849087]">
                                No before images uploaded by the citizen.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {beforeImages.map((image) => (
                                <div key={image.id} className="border border-[#e3e7df] p-3">
                                    <img
                                        src={getImageUrl(image.image)}
                                        alt="Complaint before evidence"
                                        className="w-full h-56 object-cover"
                                    />

                                    <p className="text-xs text-[#849087] mt-3">
                                        Uploaded: {formatDate(image.uploaded_at)}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* After Images */}
                <div>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-1 h-5 bg-[#66806f]" />
                        <h3 className="text-sm font-semibold text-[#34483d]">
                            After Images
                        </h3>
                        <span className="text-xs text-[#849087]">
                            ({afterImages.length})
                        </span>
                    </div>

                    {afterImages.length === 0 ? (
                        <div className="border border-dashed border-[#dce3da] bg-[#fafbf8] p-6">
                            <p className="text-sm text-[#849087]">
                                No resolution images uploaded by the worker.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {afterImages.map((image) => (
                                <div key={image.id} className="border border-[#e3e7df] p-3">
                                    <img
                                        src={getImageUrl(image.image)}
                                        alt="Complaint after evidence"
                                        className="w-full h-56 object-cover"
                                    />

                                    <p className="text-xs text-[#849087] mt-3">
                                        Uploaded: {formatDate(image.uploaded_at)}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Priority Management */}
            <section className="bg-white border border-[#e3e7df] p-5 sm:p-7">
                <SectionHeading
                    eyebrow="Administrative control"
                    title="Manage Complaint Priority"
                    description="Review the current priority and change it when necessary."
                />

                <div className="flex flex-wrap items-center gap-3 mb-6">
                    <span className="text-sm text-[#718077]">
                        Current priority:
                    </span>

                    <span className={`px-3 py-1.5 text-xs font-semibold ${getPriorityStyle(complaint.priority)}`}>
                        {complaint.priority}
                    </span>
                </div>

                <form onSubmit={handlePriorityUpdate} className="max-w-xl">
                    <label className="block text-sm font-medium text-[#34483d] mb-2">
                        Select New Priority
                    </label>

                    <select
                        value={selectedPriority}
                        onChange={(e) => {
                            setSelectedPriority(e.target.value)
                            setPriorityError('')
                            setPrioritySuccess('')
                        }}
                        className={inputClass}
                    >
                        {priorities.map((priority) => (
                            <option key={priority} value={priority}>
                                {priority}
                            </option>
                        ))}
                    </select>

                    {priorityError && (
                        <p className={`text-sm p-3 mt-3 ${messageClass('error')}`}>
                            {priorityError}
                        </p>
                    )}

                    {prioritySuccess && (
                        <p className={`text-sm p-3 mt-3 ${messageClass('success')}`}>
                            {prioritySuccess}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={
                            updatingPriority ||
                            selectedPriority === complaint.priority
                        }
                        className={`${buttonClass} mt-4`}
                    >
                        {updatingPriority ? 'Updating...' : 'Update Priority'}
                    </button>
                </form>
            </section>

            {/* Status Management */}
            <section className="bg-white border border-[#e3e7df] p-5 sm:p-7">
                <SectionHeading
                    eyebrow="Administrative control"
                    title="Manage Complaint Status"
                    description="Update the complaint status according to the permitted workflow."
                />

                <form onSubmit={handleStatusUpdate} className="max-w-2xl space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-[#34483d] mb-2">
                            Select New Status
                        </label>

                        <select
                            value={newStatus}
                            onChange={(e) => {
                                setNewStatus(e.target.value)
                                setStatusError('')
                            }}
                            className={inputClass}
                        >
                            <option value="">Choose Status</option>

                            {(allowedStatuses[complaint.status] || []).map((status) => (
                                <option key={status} value={status}>
                                    {formatStatus(status)}
                                </option>
                            ))}
                        </select>

                        {(!allowedStatuses[complaint.status] ||
                            allowedStatuses[complaint.status].length === 0) && (
                            <p className="text-xs text-[#849087] mt-2">
                                No further administrative status transition is available.
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#34483d] mb-2">
                            Remarks
                        </label>

                        <textarea
                            value={remarks}
                            onChange={(e) => setRemarks(e.target.value)}
                            rows="3"
                            placeholder="Enter remarks about this status update..."
                            className={`${inputClass} resize-y`}
                        />
                    </div>

                    {statusError && (
                        <p className={`text-sm p-3 ${messageClass('error')}`}>
                            {statusError}
                        </p>
                    )}

                    {statusMessage && (
                        <p className={`text-sm p-3 ${messageClass('success')}`}>
                            {statusMessage}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={
                            updating ||
                            !allowedStatuses[complaint.status]?.length
                        }
                        className={buttonClass}
                    >
                        {updating ? 'Updating...' : 'Update Status'}
                    </button>
                </form>
            </section>

            {/* Worker Assignment */}
            <section className="bg-white border border-[#e3e7df] p-5 sm:p-7">
                <SectionHeading
                    eyebrow="Workforce management"
                    title="Assign Complaint to Worker"
                    description="Assign or reassign this complaint to an active worker."
                />

                <div className="bg-[#f4f6f2] border-l-4 border-[#35684f] p-4 mb-6">
                    <p className="text-xs font-medium uppercase tracking-wide text-[#718077]">
                        Currently Assigned Worker
                    </p>

                    <p className="text-sm font-semibold text-[#263a32] mt-1">
                        {complaint.assigned_to_username || 'Not Assigned'}
                    </p>

                    <p className="text-xs text-[#718077] mt-3">
                        Current complaint status: {formatStatus(complaint.status)}
                    </p>
                </div>

                {!canAssignWorker && (
                    <p className="text-sm text-amber-800 bg-amber-50 border border-amber-200 p-3 mb-5">
                        Worker assignment is unavailable for complaints with this status.
                    </p>
                )}

                <form onSubmit={handleAssignWorker} className="max-w-xl">
                    <label className="block text-sm font-medium text-[#34483d] mb-2">
                        Select Worker
                    </label>

                    <select
                        value={selectedWorker}
                        onChange={(e) => {
                            setSelectedWorker(e.target.value)
                            setAssignError('')
                        }}
                        className={inputClass}
                    >
                        <option value="">
                            Choose a worker to assign
                        </option>

                        {workers.map((worker) => (
                            <option key={worker.id} value={worker.id}>
                                {worker.username}
                                {Number(complaint.assigned_to) === Number(worker.id)
                                    ? ' (Currently Assigned)'
                                    : ''}
                            </option>
                        ))}
                    </select>

                    {workers.length === 0 && (
                        <p className="text-xs text-[#849087] mt-2">
                            No active workers available.
                        </p>
                    )}

                    {assignError && (
                        <p className={`text-sm p-3 mt-3 ${messageClass('error')}`}>
                            {assignError}
                        </p>
                    )}

                    {assignMessage && (
                        <p className={`text-sm p-3 mt-3 ${messageClass('success')}`}>
                            {assignMessage}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={
                            assigning ||
                            workers.length === 0 ||
                            !canAssignWorker
                        }
                        className={`${buttonClass} mt-4`}
                    >
                        {assigning ? 'Assigning...' : 'Assign Worker'}
                    </button>
                </form>
            </section>

            {/* Status History */}
            <section className="bg-white border border-[#e3e7df] p-5 sm:p-7">
                <SectionHeading
                    eyebrow="Audit record"
                    title="Complaint Status History"
                    description="A record of previous status transitions and administrative remarks."
                />

                {history.length === 0 ? (
                    <div className="border border-dashed border-[#dce3da] bg-[#fafbf8] p-6">
                        <p className="text-sm text-[#849087]">
                            No status history available.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-0">
                        {history.map((item, index) => (
                            <div
                                key={item.id}
                                className={`relative pl-7 pb-7 ${
                                    index !== history.length - 1
                                        ? 'border-l-2 border-[#dce5dc] ml-1'
                                        : 'ml-1'
                                }`}
                            >
                                <span className="absolute -left-[6px] top-1 w-3 h-3 bg-[#35684f] border-2 border-white rounded-full" />

                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="px-3 py-1 text-xs font-semibold bg-gray-100 text-gray-700">
                                        {formatStatus(item.old_status)}
                                    </span>

                                    <span className="text-[#849087] text-sm">
                                        →
                                    </span>

                                    <span className={`border px-3 py-1 text-xs font-semibold ${getStatusStyle(item.new_status)}`}>
                                        {formatStatus(item.new_status)}
                                    </span>
                                </div>

                                <p className="text-sm text-[#53645a] mt-3">
                                    {item.remarks || 'No remarks provided'}
                                </p>

                                <p className="text-xs text-[#718077] mt-2">
                                    Updated by: {item.changed_by_username || 'Unknown'}
                                </p>

                                <p className="text-xs text-[#9aa49c] mt-1">
                                    {formatDate(item.changed_at)}
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </section>

        </div>
    )
}

export default AdminComplaintDetails
