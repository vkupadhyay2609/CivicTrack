
import { useEffect, useState } from 'react'
import API from '../../../services/api'

function ManageWorkers() {
    const [workers, setWorkers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [editingWorker, setEditingWorker] = useState(null)

    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        phone: ''
    })

    const fetchWorkers = async () => {
        try {
            setLoading(true)
            setError('')
            const response = await API.get('auth/workers/')
            setWorkers(response.data)
        } catch (err) {
            setError(
                err.response?.data?.error ||
                'Unable to load workers.'
            )
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchWorkers()
    }, [])

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const resetForm = () => {
        setFormData({
            username: '',
            email: '',
            password: '',
            phone: ''
        })
        setEditingWorker(null)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            setError('')
            setSuccess('')

            if (editingWorker) {
                await API.patch('auth/workers/', {
                    id: editingWorker.id,
                    ...formData
                })
                setSuccess('Worker updated successfully.')
            } else {
                await API.post('auth/workers/', formData)
                setSuccess('Worker created successfully.')
            }

            resetForm()
            fetchWorkers()
        } catch (err) {
            const responseData = err.response?.data

            if (typeof responseData === 'object' && responseData !== null) {
                const messages = Object.entries(responseData).map(([field, value]) => {
                    const message = Array.isArray(value)
                        ? value.join(', ')
                        : value

                    return `${field}: ${message}`
                })

                setError(messages.join(' | '))
            } else {
                setError('Unable to save worker.')
            }
        }
    }

    const handleEdit = (worker) => {
        setEditingWorker(worker)

        setFormData({
            username: worker.username || '',
            email: worker.email || '',
            password: '',
            phone: worker.phone || ''
        })

        setError('')
        setSuccess('')
    }

    const handleToggleStatus = async (worker) => {
        try {
            setError('')
            setSuccess('')

            if (worker.is_active) {
                await API.delete('auth/workers/', {
                    data: { id: worker.id }
                })
                setSuccess('Worker deactivated successfully.')
            } else {
                await API.patch('auth/workers/', {
                    id: worker.id,
                    is_active: true
                })
                setSuccess('Worker activated successfully.')
            }

            fetchWorkers()
        } catch (err) {
            const responseData = err.response?.data

            if (typeof responseData === 'object' && responseData !== null) {
                const messages = Object.values(responseData)
                    .flat()
                    .join(' ')

                setError(messages || 'Unable to change worker status.')
            } else {
                setError('Unable to change worker status.')
            }
        }
    }

    const activeWorkers = workers.filter(worker => worker.is_active).length
    const inactiveWorkers = workers.length - activeWorkers

    return (
        <div className="min-h-full bg-[#f4f5f1] p-5 md:p-8">

            {/* Page heading */}
            <div className="mb-8">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#66816f]">
                    Administration / Workforce
                </p>

                <h1 className="text-2xl font-bold tracking-tight text-[#263a32] md:text-3xl">
                    Manage Workers
                </h1>

                <p className="mt-2 text-sm text-[#718078]">
                    Maintain worker accounts and manage workforce access.
                </p>
            </div>

            {/* Notifications */}
            {error && (
                <div className="mb-5 border-l-4 border-red-600 bg-red-50 px-4 py-3 text-sm text-red-800">
                    {error}
                </div>
            )}

            {success && (
                <div className="mb-5 border-l-4 border-[#35684f] bg-[#edf4ed] px-4 py-3 text-sm text-[#285b45]">
                    {success}
                </div>
            )}

            {/* Workforce overview */}
            <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

                <div className="border border-[#e3e7df] bg-white p-5">
                    <p className="text-sm text-[#718078]">Total Workers</p>
                    <p className="mt-2 text-3xl font-bold text-[#263a32]">
                        {workers.length}
                    </p>
                </div>

                <div className="border border-[#e3e7df] border-l-4 border-l-[#35684f] bg-white p-5">
                    <p className="text-sm text-[#718078]">Active Workers</p>
                    <p className="mt-2 text-3xl font-bold text-[#285b45]">
                        {activeWorkers}
                    </p>
                </div>

                <div className="border border-[#e3e7df] border-l-4 border-l-[#a66b42] bg-white p-5">
                    <p className="text-sm text-[#718078]">Inactive Workers</p>
                    <p className="mt-2 text-3xl font-bold text-[#8a603e]">
                        {inactiveWorkers}
                    </p>
                </div>

            </div>

            {/* Worker form */}
            <section className="mb-8 border border-[#e3e7df] bg-white">

                <div className="border-b border-[#e3e7df] px-5 py-4 md:px-6">
                    <h2 className="text-lg font-semibold text-[#263a32]">
                        {editingWorker ? 'Update Worker Details' : 'Register New Worker'}
                    </h2>

                    <p className="mt-1 text-sm text-[#718078]">
                        {editingWorker
                            ? 'Modify the selected worker account information.'
                            : 'Create an account for a new workforce member.'}
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="p-5 md:p-6">

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                        <div>
                            <label className="mb-2 block text-sm font-medium text-[#34483d]">
                                Username <span className="text-red-600">*</span>
                            </label>
                            <input
                                type="text"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                required
                                className="w-full border border-[#dce2d9] bg-[#fafbf8] px-3 py-2.5 text-sm text-[#263a32] outline-none transition focus:border-[#35684f] focus:ring-1 focus:ring-[#35684f]"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-[#34483d]">
                                Email Address <span className="text-red-600">*</span>
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full border border-[#dce2d9] bg-[#fafbf8] px-3 py-2.5 text-sm text-[#263a32] outline-none transition focus:border-[#35684f] focus:ring-1 focus:ring-[#35684f]"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-[#34483d]">
                                Phone Number
                            </label>
                            <input
                                type="text"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full border border-[#dce2d9] bg-[#fafbf8] px-3 py-2.5 text-sm text-[#263a32] outline-none transition focus:border-[#35684f] focus:ring-1 focus:ring-[#35684f]"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-[#34483d]">
                                {editingWorker ? 'New Password' : 'Password'}
                                {!editingWorker && <span className="text-red-600"> *</span>}
                            </label>
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                required={!editingWorker}
                                placeholder={
                                    editingWorker
                                        ? 'Leave blank to keep current password'
                                        : 'Enter password'
                                }
                                className="w-full border border-[#dce2d9] bg-[#fafbf8] px-3 py-2.5 text-sm text-[#263a32] outline-none transition focus:border-[#35684f] focus:ring-1 focus:ring-[#35684f]"
                            />
                        </div>

                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">

                        <button
                            type="submit"
                            className="bg-[#285b45] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#173f38]"
                        >
                            {editingWorker ? 'Save Changes' : 'Register Worker'}
                        </button>

                        {editingWorker && (
                            <button
                                type="button"
                                onClick={resetForm}
                                className="border border-[#dce2d9] bg-white px-5 py-2.5 text-sm font-medium text-[#52645a] transition hover:bg-[#f4f5f1]"
                            >
                                Cancel
                            </button>
                        )}

                    </div>

                </form>
            </section>

            {/* Workers table */}
            <section className="border border-[#e3e7df] bg-white">

                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e3e7df] px-5 py-4 md:px-6">
                    <div>
                        <h2 className="text-lg font-semibold text-[#263a32]">
                            Workforce Directory
                        </h2>
                        <p className="mt-1 text-sm text-[#718078]">
                            Registered worker accounts and their current access status.
                        </p>
                    </div>

                    <span className="border border-[#e3e7df] bg-[#f4f5f1] px-3 py-1 text-xs font-semibold text-[#52645a]">
                        {workers.length} RECORDS
                    </span>
                </div>

                {loading ? (
                    <div className="px-6 py-12 text-center text-sm text-[#718078]">
                        Loading workforce records...
                    </div>
                ) : workers.length === 0 ? (
                    <div className="px-6 py-12 text-center">
                        <p className="font-medium text-[#34483d]">
                            No workers registered
                        </p>
                        <p className="mt-1 text-sm text-[#718078]">
                            Register a worker using the form above.
                        </p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">

                            <thead className="bg-[#f4f5f1] text-xs uppercase tracking-wide text-[#68776e]">
                                <tr>
                                    <th className="px-5 py-3 font-semibold">Worker</th>
                                    <th className="px-5 py-3 font-semibold">Email</th>
                                    <th className="px-5 py-3 font-semibold">Phone</th>
                                    <th className="px-5 py-3 font-semibold">Status</th>
                                    <th className="px-5 py-3 font-semibold">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-[#edf0eb]">

                                {workers.map(worker => (
                                    <tr
                                        key={worker.id}
                                        className="transition hover:bg-[#fafbf8]"
                                    >
                                        <td className="px-5 py-4">
                                            <div className="font-semibold text-[#34483d]">
                                                {worker.username}
                                            </div>
                                            <div className="mt-1 text-xs text-[#8a968e]">
                                                ID: {worker.id}
                                            </div>
                                        </td>

                                        <td className="px-5 py-4 text-sm text-[#68776e]">
                                            {worker.email}
                                        </td>

                                        <td className="px-5 py-4 text-sm text-[#68776e]">
                                            {worker.phone || '-'}
                                        </td>

                                        <td className="px-5 py-4">
                                            <span className={`inline-flex items-center gap-2 px-2.5 py-1 text-xs font-semibold ${
                                                worker.is_active
                                                    ? 'bg-[#edf4ed] text-[#285b45]'
                                                    : 'bg-[#f7eee8] text-[#98613e]'
                                            }`}>
                                                <span className={`h-1.5 w-1.5 rounded-full ${
                                                    worker.is_active
                                                        ? 'bg-[#35684f]'
                                                        : 'bg-[#b4774d]'
                                                }`} />
                                                {worker.is_active ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <div className="flex flex-wrap items-center gap-4 text-sm">
                                                <button
                                                    onClick={() => handleEdit(worker)}
                                                    className="font-semibold text-[#285b45] hover:text-[#173f38] hover:underline"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() => handleToggleStatus(worker)}
                                                    className={`font-semibold hover:underline ${
                                                        worker.is_active
                                                            ? 'text-[#a34d42]'
                                                            : 'text-[#285b45]'
                                                    }`}
                                                >
                                                    {worker.is_active ? 'Deactivate' : 'Activate'}
                                                </button>
                                            </div>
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

export default ManageWorkers
