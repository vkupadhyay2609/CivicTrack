
import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import API from '../../../services/api'

const getImageUrl = (imagePath) => {
    if (!imagePath) return ''

    if (imagePath.startsWith('http')) {
        return imagePath
    }

    const backendUrl = new URL(API.defaults.baseURL).origin

    return `${backendUrl}${imagePath.startsWith('/') ? '' : '/'}${imagePath}`
}

function WorkerComplaintDetails() {

    const { id } = useParams()

    const [complaint, setComplaint] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const [updating, setUpdating] = useState(false)
    const [updateMessage, setUpdateMessage] = useState('')
    const [updateError, setUpdateError] = useState('')

    const [statusHistory, setStatusHistory] = useState([])
    const [historyLoading, setHistoryLoading] = useState(true)
    const [historyError, setHistoryError] = useState('')

    const [selectedImage, setSelectedImage] = useState(null)
    const [uploading, setUploading] = useState(false)
    const [uploadError, setUploadError] = useState('')
    const [uploadSuccess, setUploadSuccess] = useState('')

    useEffect(() => {

        const fetchComplaint = async () => {
            try {
                const response = await API.get(`complaints/${id}/`)
                setComplaint(response.data)

            } catch (err) {
                console.error(err)
                setError('Unable to load complaint details.')

            } finally {
                setLoading(false)
            }
        }

        fetchComplaint()

    }, [id])

    const fetchStatusHistory = async () => {
        try {
            setHistoryLoading(true)
            setHistoryError('')

            const response = await API.get(`complaints/${id}/history/`)
            setStatusHistory(response.data)

        } catch (err) {
            console.error(err)
            setHistoryError('Unable to load status history.')

        } finally {
            setHistoryLoading(false)
        }
    }

    useEffect(() => {
        fetchStatusHistory()
    }, [id])

    const handleStatusUpdate = async (newStatus) => {
        try {
            setUpdating(true)
            setUpdateMessage('')
            setUpdateError('')

            await API.patch(`complaints/${id}/status/`, {
                status: newStatus
            })

            setComplaint(prev => ({
                ...prev,
                status: newStatus
            }))

            setUpdateMessage('Complaint status updated successfully.')

            await fetchStatusHistory()

        } catch (err) {
            console.error(err)

            setUpdateError(
                err.response?.data?.error ||
                'Unable to update complaint status.'
            )

        } finally {
            setUpdating(false)
        }
    }

    const handleImageUpload = async () => {

        if (!selectedImage) {
            setUploadError('Please select an image first.')
            return
        }

        try {
            setUploading(true)
            setUploadError('')
            setUploadSuccess('')

            const formData = new FormData()

            formData.append('complaint', id)
            formData.append('image', selectedImage)
            formData.append('image_type', 'AFTER')

            await API.post('complaints/upload-image/', formData)

            const response = await API.get(`complaints/${id}/`)
            setComplaint(response.data)

            setSelectedImage(null)
            setUploadSuccess('After-work image uploaded successfully.')

        } catch (err) {
            console.error(err)

            setUploadError(
                err.response?.data?.error ||
                'Unable to upload image.'
            )

        } finally {
            setUploading(false)
        }
    }

    const getStatusStyle = (status) => {
        const styles = {
            ASSIGNED: 'bg-blue-50 text-blue-800 border-blue-200',
            IN_PROGRESS: 'bg-amber-50 text-amber-800 border-amber-200',
            RESOLVED: 'bg-green-50 text-green-800 border-green-200',
            CLOSED: 'bg-slate-100 text-slate-700 border-slate-200',
            REJECTED: 'bg-red-50 text-red-800 border-red-200',
            SUBMITTED: 'bg-slate-100 text-slate-700 border-slate-200',
            UNDER_REVIEW: 'bg-purple-50 text-purple-800 border-purple-200'
        }

        return styles[status] || 'bg-slate-100 text-slate-700 border-slate-200'
    }

    const getPriorityStyle = (priority) => {
        const styles = {
            LOW: 'bg-slate-100 text-slate-700',
            MEDIUM: 'bg-blue-50 text-blue-800',
            HIGH: 'bg-orange-50 text-orange-800',
            CRITICAL: 'bg-red-50 text-red-800'
        }

        return styles[priority] || 'bg-slate-100 text-slate-700'
    }

    const formatDate = (date) => {
        if (!date) return '—'

        return new Date(date).toLocaleString('en-IN', {
            dateStyle: 'medium',
            timeStyle: 'short'
        })
    }

    const renderImages = (type) => {
        const images = complaint.images?.filter(
            image => image.image_type === type
        ) || []

        if (images.length === 0) {
            return (
                <div className="border border-dashed border-[#dce3d9] bg-[#f8f9f6] px-4 py-10 text-center">
                    <p className="text-sm text-[#879188]">
                        No {type.toLowerCase()}-work images available.
                    </p>
                </div>
            )
        }

        return (
            <div className="space-y-5">

                {images.map(image => (
                    <div key={image.id} className="border border-[#e4e9e1] bg-white p-3">

                        <img
                            src={getImageUrl(image.image)}
                            alt={`${type} work`}
                            className="h-56 w-full object-cover"
                        />

                        <p className="mt-3 text-xs text-[#78847b]">
                            Uploaded: {formatDate(image.uploaded_at)}
                        </p>

                    </div>
                ))}

            </div>
        )
    }

    if (loading) {
        return (
            <div className="p-6 md:p-8 text-sm text-slate-500">
                Loading complaint details...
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

    if (!complaint) {
        return (
            <div className="p-8 text-sm text-slate-600">
                Complaint not found.
            </div>
        )
    }

    return (
        <div className="min-h-full bg-[#f4f5f1] p-5 md:p-8">

            {/* PAGE HEADING */}
            <div className="mb-8 border-b border-[#dfe5dc] pb-6">

                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#557260]">
                    Worker Portal / Assigned Complaints
                </p>

                <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#263a32]">
                    Complaint Details
                </h1>

                <p className="mt-2 text-sm text-[#68766d]">
                    Review the reported issue, document your work, and update its progress.
                </p>

            </div>

            {/* COMPLAINT INFORMATION */}
            <div className="mb-6 border border-[#e1e6de] bg-white">

                <div className="flex flex-col gap-4 border-b border-[#e7ebe4] px-5 py-5 md:flex-row md:items-center md:justify-between md:px-6">

                    <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#78847b]">
                            Complaint Reference
                        </p>

                        <h2 className="mt-1 text-xl font-bold text-[#244b38]">
                            {complaint.complaint_number}
                        </h2>
                    </div>

                    <span className={`inline-flex w-fit border px-3 py-1.5 text-xs font-semibold ${getStatusStyle(complaint.status)}`}>
                        {complaint.status.replaceAll('_', ' ')}
                    </span>

                </div>

                <div className="p-5 md:p-6">

                    <div className="mb-6">

                        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#78847b]">
                            Complaint Title
                        </p>

                        <h3 className="text-lg font-semibold text-[#263a32]">
                            {complaint.title}
                        </h3>

                    </div>

                    <div className="mb-6">

                        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#78847b]">
                            Description
                        </p>

                        <p className="whitespace-pre-line text-sm leading-7 text-[#526158]">
                            {complaint.description}
                        </p>

                    </div>

                    <div className="grid grid-cols-1 gap-5 border-t border-[#edf0eb] pt-5 sm:grid-cols-2">

                        <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-[#879188]">
                                Current Status
                            </p>

                            <span className={`mt-2 inline-block border px-3 py-1.5 text-xs font-semibold ${getStatusStyle(complaint.status)}`}>
                                {complaint.status.replaceAll('_', ' ')}
                            </span>
                        </div>

                        <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-[#879188]">
                                Priority
                            </p>

                            <span className={`mt-2 inline-block px-3 py-1.5 text-xs font-semibold ${getPriorityStyle(complaint.priority)}`}>
                                {complaint.priority}
                            </span>
                        </div>

                    </div>

                </div>

            </div>

            {/* COMPLAINT IMAGES */}
            <div className="mb-6 border border-[#e1e6de] bg-white">

                <div className="border-b border-[#e7ebe4] px-5 py-5 md:px-6">

                    <h3 className="text-lg font-bold text-[#263a32]">
                        Work Documentation
                    </h3>

                    <p className="mt-1 text-sm text-[#78847b]">
                        Compare the reported condition with the completed work.
                    </p>

                </div>

                <div className="grid grid-cols-1 gap-6 p-5 md:grid-cols-2 md:p-6">

                    <div>
                        <div className="mb-4 border-b border-[#edf0eb] pb-3">
                            <h4 className="text-sm font-bold text-[#34483d]">
                                Before Work
                            </h4>
                        </div>

                        {renderImages('BEFORE')}
                    </div>

                    <div>
                        <div className="mb-4 border-b border-[#edf0eb] pb-3">
                            <h4 className="text-sm font-bold text-[#34483d]">
                                After Work
                            </h4>
                        </div>

                        {renderImages('AFTER')}
                    </div>

                </div>

            </div>

            {/* AFTER-WORK IMAGE UPLOAD */}
            {complaint.status === 'IN_PROGRESS' && (

                <div className="mb-6 border border-[#e1e6de] bg-white">

                    <div className="border-b border-[#e7ebe4] px-5 py-5 md:px-6">

                        <h3 className="text-lg font-bold text-[#263a32]">
                            Upload After-Work Evidence
                        </h3>

                        <p className="mt-1 text-sm text-[#78847b]">
                            Upload a photograph showing the completed work.
                        </p>

                    </div>

                    <div className="p-5 md:p-6">

                        <label className="mb-2 block text-sm font-semibold text-[#34483d]">
                            Select Image
                        </label>

                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                                setSelectedImage(e.target.files[0] || null)
                                setUploadError('')
                                setUploadSuccess('')
                            }}
                            className="block w-full border border-[#dce3d9] bg-[#fafbf8] p-3 text-sm text-[#526158] file:mr-4 file:border-0 file:bg-[#e8eee8] file:px-4 file:py-2 file:font-semibold file:text-[#285b45]"
                        />

                        {selectedImage && (
                            <p className="mt-3 text-sm text-[#557260]">
                                Selected: {selectedImage.name}
                            </p>
                        )}

                        <button
                            onClick={handleImageUpload}
                            disabled={!selectedImage || uploading}
                            className="mt-5 bg-[#285b45] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#173f38] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {uploading ? 'Uploading...' : 'Upload Image'}
                        </button>

                        {uploadSuccess && (
                            <p className="mt-4 border border-green-200 bg-green-50 p-3 text-sm text-green-800">
                                {uploadSuccess}
                            </p>
                        )}

                        {uploadError && (
                            <p className="mt-4 border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                                {uploadError}
                            </p>
                        )}

                    </div>

                </div>

            )}

            {/* STATUS UPDATE */}
            <div className="mb-6 border border-[#e1e6de] bg-white">

                <div className="border-b border-[#e7ebe4] px-5 py-5 md:px-6">

                    <h3 className="text-lg font-bold text-[#263a32]">
                        Work Progress
                    </h3>

                    <p className="mt-1 text-sm text-[#78847b]">
                        Update the complaint status as work progresses.
                    </p>

                </div>

                <div className="p-5 md:p-6">

                    {complaint.status === 'ASSIGNED' && (

                        <div>
                            <p className="mb-4 text-sm text-[#526158]">
                                This complaint is assigned to you and is ready to be started.
                            </p>

                            <button
                                onClick={() => handleStatusUpdate('IN_PROGRESS')}
                                disabled={updating}
                                className="bg-[#285b45] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#173f38] disabled:opacity-50"
                            >
                                {updating ? 'Updating...' : 'Start Work'}
                            </button>
                        </div>

                    )}

                    {complaint.status === 'IN_PROGRESS' && (

                        <div>
                            <p className="mb-4 text-sm text-[#526158]">
                                Work is currently in progress. Once completed, update the complaint as resolved.
                            </p>

                            <button
                                onClick={() => handleStatusUpdate('RESOLVED')}
                                disabled={updating}
                                className="bg-[#285b45] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#173f38] disabled:opacity-50"
                            >
                                {updating ? 'Updating...' : 'Mark as Resolved'}
                            </button>
                        </div>

                    )}

                    {['RESOLVED', 'CLOSED'].includes(complaint.status) && (

                        <div className="border border-green-200 bg-green-50 p-4">
                            <p className="text-sm font-semibold text-green-800">
                                This complaint has been resolved.
                            </p>
                        </div>

                    )}

                    {updateMessage && (
                        <p className="mt-4 border border-green-200 bg-green-50 p-3 text-sm text-green-800">
                            {updateMessage}
                        </p>
                    )}

                    {updateError && (
                        <p className="mt-4 border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                            {updateError}
                        </p>
                    )}

                </div>

            </div>

            {/* STATUS HISTORY */}
            <div className="border border-[#e1e6de] bg-white">

                <div className="border-b border-[#e7ebe4] px-5 py-5 md:px-6">

                    <h3 className="text-lg font-bold text-[#263a32]">
                        Complaint Status History
                    </h3>

                    <p className="mt-1 text-sm text-[#78847b]">
                        A record of status changes made to this complaint.
                    </p>

                </div>

                <div className="p-5 md:p-6">

                    {historyLoading ? (

                        <p className="text-sm text-[#78847b]">
                            Loading history...
                        </p>

                    ) : historyError ? (

                        <p className="border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                            {historyError}
                        </p>

                    ) : statusHistory.length === 0 ? (

                        <p className="text-sm text-[#78847b]">
                            No status history available.
                        </p>

                    ) : (

                        <div className="space-y-6">

                            {statusHistory.map((item) => (

                                <div
                                    key={item.id}
                                    className="relative border-l-2 border-[#a9c0ad] pl-5 pb-1"
                                >

                                    <div className="absolute -left-[5px] top-1 h-2 w-2 bg-[#35684f]" />

                                    <p className="font-semibold text-[#34483d]">
                                        {item.old_status
                                            ? item.old_status.replaceAll('_', ' ')
                                            : 'Initial'}
                                        {' → '}
                                        {item.new_status.replaceAll('_', ' ')}
                                    </p>

                                    <p className="mt-2 text-sm text-[#68766d]">
                                        Updated by: {item.changed_by_username}
                                    </p>

                                    <p className="mt-1 text-xs text-[#879188]">
                                        {formatDate(item.changed_at)}
                                    </p>

                                    {item.remarks && (
                                        <p className="mt-3 border border-[#edf0eb] bg-[#fafbf8] p-3 text-sm text-[#526158]">
                                            <span className="font-semibold">Remarks:</span> {item.remarks}
                                        </p>
                                    )}

                                </div>

                            ))}

                        </div>

                    )}

                </div>

            </div>

        </div>
    )
}

export default WorkerComplaintDetails
