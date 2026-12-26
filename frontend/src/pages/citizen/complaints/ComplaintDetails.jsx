
import { useParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import API from '../../../services/api'

function ComplaintDetails() {
  const { id } = useParams()

  const [complaint, setComplaint] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [history, setHistory] = useState([])

  // Image Upload States
  const [selectedImage, setSelectedImage] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState('')
  const [uploadSuccess, setUploadSuccess] = useState('')

  // Feedback States
  const [rating, setRating] = useState(0)
  const [feedbackComment, setFeedbackComment] = useState('')
  const [feedbackSubmitting, setFeedbackSubmitting] = useState(false)
  const [feedbackError, setFeedbackError] = useState('')
  const [feedbackSuccess, setFeedbackSuccess] = useState('')

  useEffect(() => {
    fetchComplaintDetails()
    fetchComplaintHistory()
  }, [id])

  const fetchComplaintDetails = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await API.get(`complaints/${id}/`)
      setComplaint(response.data)
    } catch (error) {
      console.error('Complaint details error:', error)
      setError('Unable to load complaint details.')
    } finally {
      setLoading(false)
    }
  }

  const fetchComplaintHistory = async () => {
    try {
      const response = await API.get(`complaints/${id}/history/`)
      const data = response.data.results || response.data

      setHistory(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Complaint history error:', error)
    }
  }

  // Image Upload Function
  const handleImageUpload = async (e) => {
    e.preventDefault()

    if (!selectedImage) {
      setUploadError('Please select an image first.')
      return
    }

    const formData = new FormData()
    formData.append('complaint', id)
    formData.append('image', selectedImage)
    formData.append('image_type', 'BEFORE')

    try {
      setUploading(true)
      setUploadError('')
      setUploadSuccess('')

      await API.post('complaints/upload-image/', formData)

      setUploadSuccess('Before image uploaded successfully!')
      setSelectedImage(null)

      await fetchComplaintDetails()
    } catch (error) {
      console.error('Image upload error:', error)
      console.log('UPLOAD RESPONSE DATA:', error.response?.data)

      setUploadError(
        error.response?.data?.error ||
        'Unable to upload image. Please try again.'
      )
    } finally {
      setUploading(false)
    }
  }

  // Submit Complaint Feedback
  const handleFeedbackSubmit = async (e) => {
    e.preventDefault()

    if (!rating) {
      setFeedbackError('Please select a rating.')
      return
    }

    try {
      setFeedbackSubmitting(true)
      setFeedbackError('')
      setFeedbackSuccess('')

      const response = await API.post(`complaints/${id}/feedback/`, {
        rating,
        comment: feedbackComment
      })

      setFeedbackSuccess(
        response.data.message || 'Feedback submitted successfully!'
      )

      await fetchComplaintDetails()
    } catch (error) {
      console.error('Feedback submission error:', error)
      console.log('FEEDBACK RESPONSE:', error.response?.data)

      setFeedbackError(
        error.response?.data?.error ||
        error.response?.data?.rating?.[0] ||
        error.response?.data?.detail ||
        'Unable to submit feedback. Please try again.'
      )
    } finally {
      setFeedbackSubmitting(false)
    }
  }

  const formatDate = (date) => {
    return date
      ? new Date(date).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      })
      : 'N/A'
  }

  const formatStatus = (status) => {
    return status?.replaceAll('_', ' ') || 'N/A'
  }

  const getStatusStyle = (status) => {
    const styles = {
      SUBMITTED: 'bg-sky-50 text-sky-800 border-sky-200',
      UNDER_REVIEW: 'bg-amber-50 text-amber-800 border-amber-200',
      ASSIGNED: 'bg-indigo-50 text-indigo-800 border-indigo-200',
      IN_PROGRESS: 'bg-orange-50 text-orange-800 border-orange-200',
      RESOLVED: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      CLOSED: 'bg-slate-100 text-slate-700 border-slate-200',
      REJECTED: 'bg-red-50 text-red-800 border-red-200'
    }

    return styles[status] || 'bg-slate-100 text-slate-700 border-slate-200'
  }

  const renderImages = (imageType) => {
    const images = complaint.images?.filter(
      (img) => img.image_type === imageType
    ) || []

    return (
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-[#263a32]">
            {imageType === 'BEFORE' ? 'Before Images' : 'After Images'}
          </h3>

          <span className="text-xs font-medium text-[#66766c]">
            {images.length} {images.length === 1 ? 'image' : 'images'}
          </span>
        </div>

        {images.length === 0 ? (
          <div className="border border-dashed border-[#d9e0d7] bg-[#f8f9f6] px-5 py-8 text-center">
            <p className="text-sm text-[#68766d]">
              {imageType === 'BEFORE'
                ? 'No before images uploaded yet.'
                : 'No completion images uploaded yet.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {images.map((img) => (
              <div
                key={img.id}
                className="border border-[#e3e7df] bg-white p-3"
              >
                <a
                  href={img.image.startsWith('http')
                    ? img.image
                    : `https://civictrack.averthost.app${img.image}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={img.image.startsWith('http')
                      ? img.image
                      : `https://civictrack.averthost.app${img.image}`}
                    alt={`${imageType.toLowerCase()} complaint`}
                    className="w-full h-56 object-cover"
                  />
                </a>

                <p className="text-xs text-[#758078] mt-3">
                  Uploaded: {new Date(img.uploaded_at).toLocaleString('en-IN')}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    )
  }

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto py-16 text-center">
        <div className="inline-block w-8 h-8 border-4 border-[#dce5dc] border-t-[#285b45] rounded-full animate-spin" />
        <p className="text-sm text-[#68766d] mt-4">
          Loading complaint details...
        </p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-5xl mx-auto">
        <div className="border border-red-200 bg-red-50 p-5 text-red-700">
          {error}
        </div>

        <Link
          to="/citizen/complaints"
          className="inline-block mt-5 text-sm font-semibold text-[#285b45] hover:underline"
        >
          ← Back to My Complaints
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto pb-10">

      {/* Page Header */}
      <div className="mb-7">
        <Link
          to="/citizen/complaints"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#35684f] hover:text-[#173f38] mb-5"
        >
          ← Back to My Complaints
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#718077] mb-2">
              Citizen Portal / Complaint
            </p>

            <h1 className="text-2xl sm:text-3xl font-bold text-[#263a32]">
              Complaint Details
            </h1>

            <p className="text-sm text-[#718077] mt-2">
              Review your complaint information and track its progress.
            </p>
          </div>

          <div className="sm:text-right">
            <p className="text-xs text-[#718077] uppercase tracking-wide">
              Complaint Number
            </p>
            <p className="font-semibold text-[#285b45] mt-1">
              {complaint?.complaint_number || `#${id}`}
            </p>
          </div>
        </div>
      </div>

      {complaint && (
        <div className="space-y-6">

          {/* Complaint Overview */}
          <section className="bg-white border border-[#e1e6df]">
            <div className="border-b border-[#e8ece6] px-5 sm:px-7 py-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-wider font-semibold text-[#7a887e]">
                    Complaint Overview
                  </p>

                  <h2 className="text-xl font-bold text-[#263a32] mt-2">
                    {complaint.title}
                  </h2>
                </div>

                <span
                  className={`inline-flex w-fit items-center px-3 py-1.5 text-xs font-semibold border ${getStatusStyle(complaint.status)}`}
                >
                  {formatStatus(complaint.status)}
                </span>
              </div>
            </div>

            <div className="px-5 sm:px-7 py-6 space-y-6">

              {/* Priority and Category */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <p className="text-xs uppercase tracking-wide font-semibold text-[#829087] mb-2">
                    Priority
                  </p>
                  <p className="text-sm font-semibold text-[#34483d]">
                    {complaint.priority || 'Not assigned'}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wide font-semibold text-[#829087] mb-2">
                    Category
                  </p>
                  <p className="text-sm font-semibold text-[#34483d]">
                    {typeof complaint.category === 'object'
                      ? complaint.category?.name
                      : complaint.category}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wide font-semibold text-[#829087] mb-2">
                    Assigned Worker
                  </p>
                  <p className="text-sm font-semibold text-[#34483d]">
                    {complaint.assigned_to
                      ? typeof complaint.assigned_to === 'object'
                        ? complaint.assigned_to.username
                        : complaint.assigned_to
                      : 'Not assigned yet'}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#edf0eb]" />

              {/* Location and Dates */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <p className="text-xs uppercase tracking-wide font-semibold text-[#829087] mb-2">
                    Location
                  </p>
                  <p className="text-sm text-[#34483d]">
                    {complaint.location || 'Not provided'}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wide font-semibold text-[#829087] mb-2">
                    Submitted On
                  </p>
                  <p className="text-sm text-[#34483d]">
                    {formatDate(complaint.created_at)}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wide font-semibold text-[#829087] mb-2">
                    Last Updated
                  </p>
                  <p className="text-sm text-[#34483d]">
                    {formatDate(complaint.updated_at)}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#edf0eb]" />

              {/* Description */}
              <div>
                <h3 className="text-xs uppercase tracking-wider font-semibold text-[#829087] mb-3">
                  Complaint Description
                </h3>

                <p className="text-sm text-[#46574c] leading-7 whitespace-pre-line">
                  {complaint.description}
                </p>
              </div>
            </div>
          </section>

          {/* Complaint Images */}
          <section className="bg-white border border-[#e1e6df]">
            <div className="px-5 sm:px-7 py-5 border-b border-[#e8ece6]">
              <h2 className="text-lg font-bold text-[#263a32]">
                Photographic Evidence
              </h2>
              <p className="text-sm text-[#718077] mt-1">
                Images documenting the reported issue and its resolution.
              </p>
            </div>

            <div className="p-5 sm:p-7 space-y-8">
              {renderImages('BEFORE')}

              <div className="border-t border-[#edf0eb]" />

              {renderImages('AFTER')}
            </div>
          </section>

          {/* Before Image Upload */}
          <section className="bg-white border border-[#e1e6df]">
            <div className="px-5 sm:px-7 py-5 border-b border-[#e8ece6]">
              <h2 className="text-lg font-bold text-[#263a32]">
                Add Before Image
              </h2>

              <p className="text-sm text-[#718077] mt-1">
                Add a photograph showing the issue you reported.
              </p>
            </div>

            <form
              onSubmit={handleImageUpload}
              className="p-5 sm:p-7 space-y-4"
            >
              <div>
                <label className="block text-sm font-semibold text-[#34483d] mb-2">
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
                  className="block w-full text-sm text-[#536359] border border-[#dce3da] bg-[#fafbf8] p-3
                  file:mr-4 file:py-2 file:px-4
                  file:border-0 file:bg-[#eaf0e9]
                  file:text-[#285b45] file:font-semibold
                  hover:file:bg-[#dfe9df]"
                />
              </div>

              {selectedImage && (
                <p className="text-sm text-[#536359]">
                  Selected file: <span className="font-semibold">{selectedImage.name}</span>
                </p>
              )}

              {uploadError && (
                <p className="text-sm text-red-700 bg-red-50 border border-red-200 p-3">
                  {uploadError}
                </p>
              )}

              {uploadSuccess && (
                <p className="text-sm text-[#285b45] bg-[#edf4ed] border border-[#d5e5d5] p-3">
                  {uploadSuccess}
                </p>
              )}

              <button
                type="submit"
                disabled={uploading}
                className="px-5 py-2.5 bg-[#285b45] text-white text-sm font-semibold
                hover:bg-[#173f38] disabled:opacity-50 transition-colors"
              >
                {uploading ? 'Uploading...' : 'Upload Before Image'}
              </button>
            </form>
          </section>

          {/* Citizen Feedback */}
          <section className="bg-white border border-[#e1e6df]">
            <div className="px-5 sm:px-7 py-5 border-b border-[#e8ece6]">
              <h2 className="text-lg font-bold text-[#263a32]">
                Your Feedback
              </h2>

              <p className="text-sm text-[#718077] mt-1">
                Share your experience with the complaint resolution process.
              </p>
            </div>

            <div className="p-5 sm:p-7">

              {complaint.feedback ? (

                <div className="border border-[#d5e5d5] bg-[#f4f8f2] p-5">
                  <h3 className="text-base font-semibold text-[#285b45]">
                    Feedback Submitted
                  </h3>

                  <p className="text-sm text-[#536359] mt-2">
                    Thank you for sharing your feedback.
                  </p>

                  <div className="flex gap-1 mt-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span
                        key={star}
                        className={`text-2xl ${star <= complaint.feedback.rating
                          ? 'text-amber-500'
                          : 'text-[#d5dbd3]'
                          }`}
                      >
                        ★
                      </span>
                    ))}
                  </div>

                  {complaint.feedback.comment && (
                    <div className="mt-5">
                      <p className="text-xs uppercase tracking-wide font-semibold text-[#718077]">
                        Your Comment
                      </p>
                      <p className="text-sm text-[#46574c] mt-2 leading-6">
                        {complaint.feedback.comment}
                      </p>
                    </div>
                  )}

                  {complaint.feedback.created_at && (
                    <p className="text-xs text-[#718077] mt-4">
                      Submitted on:{' '}
                      {new Date(
                        complaint.feedback.created_at
                      ).toLocaleString('en-IN')}
                    </p>
                  )}
                </div>

              ) : ['RESOLVED', 'CLOSED'].includes(complaint.status) ? (

                <form
                  onSubmit={handleFeedbackSubmit}
                  className="space-y-6"
                >
                  <p className="text-sm text-[#536359]">
                    Your complaint has been resolved. Please rate your experience.
                  </p>

                  {/* Star Rating */}
                  <div>
                    <p className="text-sm font-semibold text-[#34483d] mb-3">
                      How would you rate the resolution?
                    </p>

                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => {
                            setRating(star)
                            setFeedbackError('')
                          }}
                          className={`text-3xl transition-colors ${star <= rating
                            ? 'text-amber-500'
                            : 'text-[#d5dbd3] hover:text-amber-400'
                            }`}
                          aria-label={`Rate ${star} out of 5`}
                        >
                          ★
                        </button>
                      ))}
                    </div>

                    <p className="text-xs text-[#829087] mt-2">
                      {rating > 0
                        ? `You selected ${rating} out of 5 stars.`
                        : 'Select a rating from 1 to 5 stars.'}
                    </p>
                  </div>

                  {/* Feedback Comment */}
                  <div>
                    <label className="block text-sm font-semibold text-[#34483d] mb-2">
                      Additional Comments (Optional)
                    </label>

                    <textarea
                      value={feedbackComment}
                      onChange={(e) => setFeedbackComment(e.target.value)}
                      rows="4"
                      placeholder="Share your experience..."
                      className="w-full border border-[#dce3da] bg-[#fafbf8] p-3 text-sm text-[#34483d]
                      focus:outline-none focus:border-[#568267] focus:ring-1 focus:ring-[#568267]"
                    />
                  </div>

                  {feedbackError && (
                    <p className="text-sm text-red-700 bg-red-50 border border-red-200 p-3">
                      {feedbackError}
                    </p>
                  )}

                  {feedbackSuccess && (
                    <p className="text-sm text-[#285b45] bg-[#edf4ed] border border-[#d5e5d5] p-3">
                      {feedbackSuccess}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={feedbackSubmitting}
                    className="px-5 py-2.5 bg-[#285b45] text-white text-sm font-semibold
                    hover:bg-[#173f38] disabled:opacity-50 transition-colors"
                  >
                    {feedbackSubmitting ? 'Submitting...' : 'Submit Feedback'}
                  </button>
                </form>

              ) : (

                <div className="border border-[#e3e7df] bg-[#f8f9f6] p-5">
                  <p className="text-sm font-semibold text-[#34483d]">
                    Feedback is not available yet.
                  </p>

                  <p className="text-sm text-[#718077] mt-2 leading-6">
                    You can submit your feedback after your complaint reaches
                    RESOLVED or CLOSED status.
                  </p>
                </div>

              )}
            </div>
          </section>

        </div>
      )}

      {/* Complaint Status History */}
      <section className="mt-6 bg-white border border-[#e1e6df]">
        <div className="px-5 sm:px-7 py-5 border-b border-[#e8ece6]">
          <h2 className="text-lg font-bold text-[#263a32]">
            Complaint Status History
          </h2>

          <p className="text-sm text-[#718077] mt-1">
            A record of updates made to your complaint.
          </p>
        </div>

        <div className="p-5 sm:p-7">
          {history.length === 0 ? (

            <div className="border border-dashed border-[#d9e0d7] bg-[#f8f9f6] p-7 text-center">
              <p className="text-sm font-semibold text-[#46574c]">
                No status updates yet.
              </p>

              <p className="text-sm text-[#829087] mt-2">
                Updates will appear here as your complaint progresses.
              </p>
            </div>

          ) : (

            <div className="space-y-0">
              {history.map((item, index) => (
                <div
                  key={item.id}
                  className="relative flex gap-4 pb-7 last:pb-0"
                >
                  {/* Timeline */}
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-[#35684f] border-2 border-[#dce9dc] shrink-0 mt-1" />

                    {index !== history.length - 1 && (
                      <div className="w-px flex-1 bg-[#dce5dc] mt-1" />
                    )}
                  </div>

                  <div className="flex-1 pb-1">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[#34483d]">
                        {formatStatus(item.new_status)}
                      </h3>

                      <span className="text-xs text-[#829087]">
                        {item.changed_at
                          ? new Date(item.changed_at).toLocaleString('en-IN')
                          : 'Date unavailable'}
                      </span>
                    </div>

                    {item.remarks && (
                      <p className="text-sm text-[#68766d] mt-2 leading-6">
                        {item.remarks}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

          )}
        </div>
      </section>

    </div>
  )
}

export default ComplaintDetails
