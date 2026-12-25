
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapPin, ImagePlus, FileText, X } from 'lucide-react'
import API from '../../../services/api'

function ReportComplaint() {
  const navigate = useNavigate()

  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [submitting, setSubmitting] = useState(false)
  const [submissionError, setSubmissionError] = useState('')

  const [selectedImage, setSelectedImage] = useState(null)
  const [imagePreview, setImagePreview] = useState('')

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    category: '',
    latitude: '',
    longitude: '',
  })

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await API.get('categories/')
        const data = response.data.results || response.data

        setCategories(data)
      } catch (error) {
        console.error('Category error:', error)
        setError('Unable to load categories.')
      } finally {
        setLoading(false)
      }
    }

    fetchCategories()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }))
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]

    if (!file) return

    if (imagePreview) {
      URL.revokeObjectURL(imagePreview)
    }

    setSelectedImage(file)
    setImagePreview(URL.createObjectURL(file))
  }

  const removeImage = () => {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview)
    }

    setSelectedImage(null)
    setImagePreview('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setSubmitting(true)
    setSubmissionError('')

    try {
      const complaintData = {
        ...formData,
        latitude: formData.latitude || null,
        longitude: formData.longitude || null,
      }

      const response = await API.post(
        'complaints/create/',
        complaintData
      )

      const complaintId = response.data.id

      if (selectedImage) {
        try {
          const formDataImage = new FormData()

          formDataImage.append('complaint', complaintId)
          formDataImage.append('image', selectedImage)
          formDataImage.append('image_type', 'BEFORE')

          await API.post(
            'complaints/upload-image/',
            formDataImage
          )

          alert(
            `Complaint and BEFORE image uploaded successfully! Complaint No: ${response.data.complaint_number}`
          )

        } catch (imageError) {
          console.error('Image upload error:', imageError)

          alert(
            `Complaint submitted successfully! Complaint No: ${response.data.complaint_number}\n\nHowever, the image upload failed. You can try uploading it again later.`
          )
        }

      } else {
        alert(
          `Complaint submitted successfully! Complaint No: ${response.data.complaint_number}`
        )
      }

      setFormData({
        title: '',
        description: '',
        location: '',
        category: '',
        latitude: '',
        longitude: '',
      })

      removeImage()

      navigate('/citizen/complaints')

    } catch (error) {
      console.error('Submission error:', error)

      const errorData = error.response?.data

      if (errorData) {
        setSubmissionError(JSON.stringify(errorData))
      } else {
        setSubmissionError('Unable to connect to the server.')
      }

    } finally {
      setSubmitting(false)
    }
  }

  const inputStyle =
    'w-full border border-[#dce3db] bg-white px-4 py-3 text-sm text-[#34483d] rounded-sm outline-none focus:border-[#477b62] focus:ring-2 focus:ring-[#477b62]/10 transition placeholder:text-[#a0aaa2]'

  const labelStyle =
    'block text-sm font-semibold text-[#46564d] mb-2'

  return (
    <div className="max-w-4xl space-y-7">

      {/* Page Heading */}
      <section>
        <p className="text-sm font-semibold text-[#668071] uppercase tracking-wider">
          Citizen Services
        </p>

        <h1 className="text-3xl font-semibold text-[#263a32] mt-2">
          Report an Issue
        </h1>

        <p className="text-[#758078] mt-2">
          Provide details about the issue so the concerned department can take action.
        </p>
      </section>

      {/* Form Introduction */}
      <div className="border-l-4 border-[#477b62] bg-[#eaf1e9] px-5 py-4">
        <div className="flex items-start gap-3">
          <FileText className="text-[#35684f] mt-0.5 shrink-0" size={20} />

          <div>
            <p className="text-sm font-semibold text-[#34483d]">
              Complaint Submission Form
            </p>

            <p className="text-sm text-[#66766b] mt-1">
              Fields marked with an asterisk (*) are required. Please provide accurate information.
            </p>
          </div>
        </div>
      </div>

      {/* Complaint Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-[#e3e7df]"
      >

        {/* Section 1 */}
        <div className="px-5 md:px-8 py-6 border-b border-[#edf0eb]">

          <div className="mb-6">
            <h2 className="text-lg font-semibold text-[#34483d]">
              01. Complaint Details
            </h2>

            <p className="text-sm text-[#879188] mt-1">
              Describe the problem you are reporting.
            </p>
          </div>

          <div className="space-y-5">

            <div>
              <label className={labelStyle}>
                Complaint Title *
              </label>

              <input
                type="text"
                required
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. Large pothole near bus stop"
                className={inputStyle}
              />
            </div>

            <div>
              <label className={labelStyle}>
                Description *
              </label>

              <textarea
                name="description"
                required
                value={formData.description}
                onChange={handleChange}
                rows="5"
                placeholder="Explain the issue, its condition, and how it affects the area..."
                className={`${inputStyle} resize-y`}
              />
            </div>

          </div>

        </div>

        {/* Section 2 */}
        <div className="px-5 md:px-8 py-6 border-b border-[#edf0eb]">

          <div className="mb-6">
            <h2 className="text-lg font-semibold text-[#34483d]">
              02. Location & Classification
            </h2>

            <p className="text-sm text-[#879188] mt-1">
              Help us identify the location and responsible department.
            </p>
          </div>

          <div className="space-y-5">

            <div>
              <label className={labelStyle}>
                <span className="inline-flex items-center gap-2">
                  <MapPin size={16} />
                  Issue Location *
                </span>
              </label>

              <input
                type="text"
                required
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Enter area, street, landmark or address"
                className={inputStyle}
              />
            </div>

            <div>
              <label className={labelStyle}>
                Complaint Category *
              </label>

              {loading ? (
                <p className="text-sm text-[#879188]">
                  Loading categories...
                </p>
              ) : error ? (
                <p className="text-sm text-red-600">
                  {error}
                </p>
              ) : (
                <select
                  name="category"
                  required
                  value={formData.category}
                  onChange={handleChange}
                  className={inputStyle}
                >
                  <option value="">Select a complaint category</option>

                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              )}
            </div>

          </div>

        </div>

        {/* Section 3 */}
        <div className="px-5 md:px-8 py-6 border-b border-[#edf0eb]">

          <div className="mb-6">
            <h2 className="text-lg font-semibold text-[#34483d]">
              03. Supporting Photograph
            </h2>

            <p className="text-sm text-[#879188] mt-1">
              Attach a photograph showing the issue, if available.
            </p>
          </div>

          <label className="block text-sm font-semibold text-[#46564d] mb-2">
            Issue Photograph (Optional)
          </label>

          <div className="border border-dashed border-[#b8cbbd] bg-[#fafbf8] p-5">

            {!imagePreview ? (

              <label className="flex flex-col items-center justify-center cursor-pointer py-5">

                <ImagePlus size={32} className="text-[#668071] mb-3" />

                <p className="text-sm font-semibold text-[#35684f]">
                  Choose an image to upload
                </p>

                <p className="text-xs text-[#929b94] mt-2">
                  Select a photograph from your device
                </p>

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />

              </label>

            ) : (

              <div className="flex flex-col sm:flex-row gap-5 items-start">

                <img
                  src={imagePreview}
                  alt="Complaint preview"
                  className="w-full sm:w-56 h-44 object-cover border border-[#dce3db]"
                />

                <div>
                  <p className="text-sm font-semibold text-[#34483d]">
                    Selected Photograph
                  </p>

                  <p className="text-xs text-[#879188] mt-2 break-all">
                    {selectedImage?.name}
                  </p>

                  <button
                    type="button"
                    onClick={removeImage}
                    className="inline-flex items-center gap-2 mt-4 text-sm text-red-600 hover:text-red-800 font-medium"
                  >
                    <X size={15} />
                    Remove Image
                  </button>

                  <label className="block mt-3 text-sm text-[#35684f] font-medium cursor-pointer hover:underline">
                    Change Image

                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                </div>

              </div>

            )}

          </div>

          <p className="text-xs text-[#929b94] mt-3">
            This photograph will be stored as the BEFORE image of the complaint.
          </p>

        </div>

        {/* Submission */}
        <div className="px-5 md:px-8 py-6 bg-[#fafbf8]">

          {submissionError && (
            <div className="mb-5 bg-red-50 border border-red-200 text-red-700 p-4 text-sm">
              {submissionError}
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

            <p className="text-xs text-[#879188]">
              Please review your information before submitting.
            </p>

            <button
              type="submit"
              disabled={submitting || loading || !!error}
              className="bg-[#285b45] text-white px-8 py-3 rounded-sm font-semibold hover:bg-[#1e4937] transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? 'Submitting...' : 'Submit Complaint'}
            </button>

          </div>

        </div>

      </form>

    </div>
  )
}

export default ReportComplaint
