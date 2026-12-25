
import { useEffect, useState } from 'react'
import API from '../../../services/api'

function ManageDepartments() {
    const [departments, setDepartments] = useState([])
    const [categories, setCategories] = useState([])

    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    const [activeTab, setActiveTab] = useState('departments')

    const [editingDepartment, setEditingDepartment] = useState(null)
    const [editingCategory, setEditingCategory] = useState(null)

    const [departmentForm, setDepartmentForm] = useState({
        name: '',
        description: ''
    })

    const [categoryForm, setCategoryForm] = useState({
        name: '',
        description: '',
        department: ''
    })

    const fetchData = async () => {
        try {
            setLoading(true)
            setError('')

            const [departmentResponse, categoryResponse] =
                await Promise.all([
                    API.get('departments/'),
                    API.get('categories/')
                ])

            setDepartments(departmentResponse.data)
            setCategories(categoryResponse.data)
        } catch (err) {
            setError(
                err.response?.data?.error ||
                'Unable to load departments and categories.'
            )
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    const getErrorMessage = (err) => {
        const data = err.response?.data

        if (!data) {
            return 'Something went wrong. Please try again.'
        }

        if (typeof data === 'string') {
            return data
        }

        return Object.entries(data)
            .map(([field, value]) => {
                const message = Array.isArray(value)
                    ? value.join(', ')
                    : typeof value === 'object'
                        ? JSON.stringify(value)
                        : value

                return `${field}: ${message}`
            })
            .join(' | ')
    }

    const resetDepartmentForm = () => {
        setDepartmentForm({
            name: '',
            description: ''
        })

        setEditingDepartment(null)
    }

    const resetCategoryForm = () => {
        setCategoryForm({
            name: '',
            description: '',
            department: ''
        })

        setEditingCategory(null)
    }

    const handleDepartmentChange = (e) => {
        setDepartmentForm({
            ...departmentForm,
            [e.target.name]: e.target.value
        })
    }

    const handleCategoryChange = (e) => {
        setCategoryForm({
            ...categoryForm,
            [e.target.name]: e.target.value
        })
    }

    const handleDepartmentSubmit = async (e) => {
        e.preventDefault()

        try {
            setError('')
            setSuccess('')

            if (editingDepartment) {
                await API.patch('departments/', {
                    id: editingDepartment.id,
                    ...departmentForm
                })

                setSuccess('Department updated successfully.')
            } else {
                await API.post('departments/', departmentForm)

                setSuccess('Department created successfully.')
            }

            resetDepartmentForm()
            await fetchData()
        } catch (err) {
            setError(getErrorMessage(err))
        }
    }

    const handleEditDepartment = (department) => {
        setEditingDepartment(department)

        setDepartmentForm({
            name: department.name,
            description: department.description || ''
        })

        setError('')
        setSuccess('')
    }

    const handleDeleteDepartment = async (department) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete ${department.name}?`
        )

        if (!confirmed) return

        try {
            setError('')
            setSuccess('')

            await API.delete('departments/', {
                data: {
                    id: department.id
                }
            })

            setSuccess('Department deleted successfully.')
            await fetchData()
        } catch (err) {
            setError(getErrorMessage(err))
        }
    }

    const handleToggleDepartment = async (department) => {
        try {
            setError('')
            setSuccess('')

            await API.patch('departments/', {
                id: department.id,
                is_active: !department.is_active
            })

            setSuccess(
                `Department ${department.is_active ? 'deactivated' : 'activated'} successfully.`
            )

            await fetchData()
        } catch (err) {
            setError(getErrorMessage(err))
        }
    }

    const handleCategorySubmit = async (e) => {
        e.preventDefault()

        try {
            setError('')
            setSuccess('')

            const payload = {
                ...categoryForm,
                department: Number(categoryForm.department)
            }

            if (editingCategory) {
                await API.patch('categories/', {
                    id: editingCategory.id,
                    ...payload
                })

                setSuccess('Category updated successfully.')
            } else {
                await API.post('categories/', payload)

                setSuccess('Category created successfully.')
            }

            resetCategoryForm()
            await fetchData()
        } catch (err) {
            setError(getErrorMessage(err))
        }
    }

    const handleEditCategory = (category) => {
        setEditingCategory(category)

        setCategoryForm({
            name: category.name,
            description: category.description || '',
            department: String(category.department)
        })

        setError('')
        setSuccess('')
    }

    const handleDeleteCategory = async (category) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete ${category.name}?`
        )

        if (!confirmed) return

        try {
            setError('')
            setSuccess('')

            await API.delete('categories/', {
                data: {
                    id: category.id
                }
            })

            setSuccess('Category deleted successfully.')
            await fetchData()
        } catch (err) {
            setError(getErrorMessage(err))
        }
    }

    const handleToggleCategory = async (category) => {
        try {
            setError('')
            setSuccess('')

            await API.patch('categories/', {
                id: category.id,
                is_active: !category.is_active
            })

            setSuccess(
                `Category ${category.is_active ? 'deactivated' : 'activated'} successfully.`
            )

            await fetchData()
        } catch (err) {
            setError(getErrorMessage(err))
        }
    }

    const getDepartmentName = (departmentId) => {
        const department = departments.find(
            item => item.id === Number(departmentId)
        )

        return department ? department.name : 'Unknown'
    }

    const activeDepartments = departments.filter(
        department => department.is_active
    ).length

    const activeCategories = categories.filter(
        category => category.is_active
    ).length

    const inputClass =
        'w-full border border-[#dce3da] bg-[#fbfcfa] px-3 py-3 text-sm text-[#34483d] outline-none focus:border-[#35684f] focus:ring-1 focus:ring-[#35684f]'

    const primaryButton =
        'bg-[#285b45] hover:bg-[#173f38] text-white px-5 py-3 text-sm font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed'

    const secondaryButton =
        'border border-[#dce3da] text-[#53645a] px-5 py-3 text-sm font-medium hover:bg-[#f4f6f2] transition'

    const StatusLabel = ({ active }) => (
        <span className={`inline-block px-3 py-1 text-xs font-semibold ${
            active
                ? 'bg-emerald-50 text-emerald-800'
                : 'bg-red-50 text-red-700'
        }`}>
            {active ? 'Active' : 'Inactive'}
        </span>
    )

    const ActionButton = ({ onClick, children, color = 'green' }) => {
        const styles = {
            green: 'text-[#35684f] hover:text-[#173f38]',
            orange: 'text-orange-700 hover:text-orange-900',
            red: 'text-red-600 hover:text-red-800'
        }

        return (
            <button
                type="button"
                onClick={onClick}
                className={`text-xs font-semibold underline underline-offset-4 whitespace-nowrap ${styles[color]}`}
            >
                {children}
            </button>
        )
    }

    return (
        <div className="max-w-7xl mx-auto">

            {/* Header */}
            <div className="mb-7">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#66806f]">
                    Administration / Configuration
                </p>

                <h1 className="text-2xl font-bold text-[#263a32] mt-2">
                    Departments & Categories
                </h1>

                <p className="text-sm text-[#718077] mt-1">
                    Organise government departments and the complaint categories they manage.
                </p>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-7">
                <div className="bg-white border border-[#e3e7df] p-5 border-l-4 border-l-[#35684f]">
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#849087]">
                        Departments
                    </p>

                    <div className="flex items-end justify-between mt-2">
                        <p className="text-3xl font-bold text-[#263a32]">
                            {departments.length}
                        </p>

                        <p className="text-xs text-[#66806f]">
                            {activeDepartments} active
                        </p>
                    </div>
                </div>

                <div className="bg-white border border-[#e3e7df] p-5 border-l-4 border-l-[#66806f]">
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#849087]">
                        Categories
                    </p>

                    <div className="flex items-end justify-between mt-2">
                        <p className="text-3xl font-bold text-[#263a32]">
                            {categories.length}
                        </p>

                        <p className="text-xs text-[#66806f]">
                            {activeCategories} active
                        </p>
                    </div>
                </div>
            </div>

            {/* Messages */}
            {error && (
                <div className="mb-5 border border-red-200 bg-red-50 text-red-700 p-4 text-sm">
                    {error}
                </div>
            )}

            {success && (
                <div className="mb-5 border border-emerald-200 bg-emerald-50 text-emerald-800 p-4 text-sm">
                    {success}
                </div>
            )}

            {/* Tabs */}
            <div className="flex border-b border-[#dce3da]">
                <button
                    onClick={() => {
                        setActiveTab('departments')
                        setError('')
                        setSuccess('')
                    }}
                    className={`px-5 py-4 text-sm font-semibold transition border-b-2 ${
                        activeTab === 'departments'
                            ? 'border-[#35684f] text-[#285b45]'
                            : 'border-transparent text-[#849087] hover:text-[#34483d]'
                    }`}
                >
                    Departments ({departments.length})
                </button>

                <button
                    onClick={() => {
                        setActiveTab('categories')
                        setError('')
                        setSuccess('')
                    }}
                    className={`px-5 py-4 text-sm font-semibold transition border-b-2 ${
                        activeTab === 'categories'
                            ? 'border-[#35684f] text-[#285b45]'
                            : 'border-transparent text-[#849087] hover:text-[#34483d]'
                    }`}
                >
                    Categories ({categories.length})
                </button>
            </div>

            {loading ? (
                <div className="bg-white border border-[#e3e7df] p-8 mt-6">
                    <p className="text-sm text-[#65756b]">
                        Loading departments and categories...
                    </p>
                </div>
            ) : (
                <>

                    {/* DEPARTMENTS */}
                    {activeTab === 'departments' && (
                        <>
                            <section className="mt-6 bg-white border border-[#e3e7df] p-5 sm:p-6">
                                <div className="mb-5">
                                    <p className="text-xs font-semibold uppercase tracking-widest text-[#66806f]">
                                        Department configuration
                                    </p>

                                    <h2 className="text-lg font-semibold text-[#263a32] mt-1">
                                        {editingDepartment
                                            ? 'Update Department'
                                            : 'Add New Department'}
                                    </h2>
                                </div>

                                <form onSubmit={handleDepartmentSubmit}>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        <div>
                                            <label className="block text-sm font-medium text-[#34483d] mb-2">
                                                Department Name
                                            </label>

                                            <input
                                                type="text"
                                                name="name"
                                                value={departmentForm.name}
                                                onChange={handleDepartmentChange}
                                                required
                                                className={inputClass}
                                                placeholder="Enter department name"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-[#34483d] mb-2">
                                                Description
                                            </label>

                                            <input
                                                type="text"
                                                name="description"
                                                value={departmentForm.description}
                                                onChange={handleDepartmentChange}
                                                className={inputClass}
                                                placeholder="Brief description"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-3 mt-5">
                                        <button
                                            type="submit"
                                            className={primaryButton}
                                        >
                                            {editingDepartment
                                                ? 'Update Department'
                                                : 'Add Department'}
                                        </button>

                                        {editingDepartment && (
                                            <button
                                                type="button"
                                                onClick={resetDepartmentForm}
                                                className={secondaryButton}
                                            >
                                                Cancel
                                            </button>
                                        )}
                                    </div>
                                </form>
                            </section>

                            {/* Department List */}
                            <section className="mt-6 bg-white border border-[#e3e7df] overflow-hidden">
                                <div className="p-5 sm:p-6 border-b border-[#e3e7df]">
                                    <h2 className="text-base font-semibold text-[#263a32]">
                                        All Departments
                                    </h2>

                                    <p className="text-xs text-[#849087] mt-1">
                                        Manage department records and availability.
                                    </p>
                                </div>

                                {departments.length === 0 ? (
                                    <p className="p-8 text-sm text-[#718077]">
                                        No departments found.
                                    </p>
                                ) : (
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left min-w-[650px]">
                                            <thead className="bg-[#f4f6f2] text-xs uppercase tracking-wide text-[#53645a]">
                                                <tr>
                                                    <th className="p-4">Name</th>
                                                    <th className="p-4">Description</th>
                                                    <th className="p-4">Status</th>
                                                    <th className="p-4">Actions</th>
                                                </tr>
                                            </thead>

                                            <tbody className="divide-y divide-[#edf0eb]">
                                                {departments.map(department => (
                                                    <tr
                                                        key={department.id}
                                                        className="hover:bg-[#fafbf8]"
                                                    >
                                                        <td className="p-4 text-sm font-semibold text-[#34483d]">
                                                            {department.name}
                                                        </td>

                                                        <td className="p-4 text-sm text-[#718077]">
                                                            {department.description || '-'}
                                                        </td>

                                                        <td className="p-4">
                                                            <StatusLabel active={department.is_active} />
                                                        </td>

                                                        <td className="p-4">
                                                            <div className="flex flex-wrap gap-4">
                                                                <ActionButton
                                                                    onClick={() => handleEditDepartment(department)}
                                                                >
                                                                    Edit
                                                                </ActionButton>

                                                                <ActionButton
                                                                    color="orange"
                                                                    onClick={() => handleToggleDepartment(department)}
                                                                >
                                                                    {department.is_active ? 'Deactivate' : 'Activate'}
                                                                </ActionButton>

                                                                <ActionButton
                                                                    color="red"
                                                                    onClick={() => handleDeleteDepartment(department)}
                                                                >
                                                                    Delete
                                                                </ActionButton>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </section>
                        </>
                    )}

                    {/* CATEGORIES */}
                    {activeTab === 'categories' && (
                        <>
                            <section className="mt-6 bg-white border border-[#e3e7df] p-5 sm:p-6">
                                <div className="mb-5">
                                    <p className="text-xs font-semibold uppercase tracking-widest text-[#66806f]">
                                        Category configuration
                                    </p>

                                    <h2 className="text-lg font-semibold text-[#263a32] mt-1">
                                        {editingCategory
                                            ? 'Update Category'
                                            : 'Add New Category'}
                                    </h2>
                                </div>

                                <form onSubmit={handleCategorySubmit}>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        <div>
                                            <label className="block text-sm font-medium text-[#34483d] mb-2">
                                                Category Name
                                            </label>

                                            <input
                                                type="text"
                                                name="name"
                                                value={categoryForm.name}
                                                onChange={handleCategoryChange}
                                                required
                                                className={inputClass}
                                                placeholder="Enter category name"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-[#34483d] mb-2">
                                                Department
                                            </label>

                                            <select
                                                name="department"
                                                value={categoryForm.department}
                                                onChange={handleCategoryChange}
                                                required
                                                className={inputClass}
                                            >
                                                <option value="">
                                                    Select Department
                                                </option>

                                                {departments.map(department => (
                                                    <option
                                                        key={department.id}
                                                        value={department.id}
                                                        disabled={!department.is_active}
                                                    >
                                                        {department.name}
                                                        {!department.is_active ? ' (Inactive)' : ''}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-[#34483d] mb-2">
                                                Description
                                            </label>

                                            <textarea
                                                name="description"
                                                value={categoryForm.description}
                                                onChange={handleCategoryChange}
                                                rows="3"
                                                className={`${inputClass} resize-y`}
                                                placeholder="Describe this complaint category"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-3 mt-5">
                                        <button
                                            type="submit"
                                            disabled={activeDepartments === 0}
                                            className={primaryButton}
                                        >
                                            {editingCategory
                                                ? 'Update Category'
                                                : 'Add Category'}
                                        </button>

                                        {editingCategory && (
                                            <button
                                                type="button"
                                                onClick={resetCategoryForm}
                                                className={secondaryButton}
                                            >
                                                Cancel
                                            </button>
                                        )}
                                    </div>

                                    {activeDepartments === 0 && (
                                        <p className="text-sm text-red-600 mt-3">
                                            Create or activate a department before adding categories.
                                        </p>
                                    )}
                                </form>
                            </section>

                            {/* Category List */}
                            <section className="mt-6 bg-white border border-[#e3e7df] overflow-hidden">
                                <div className="p-5 sm:p-6 border-b border-[#e3e7df]">
                                    <h2 className="text-base font-semibold text-[#263a32]">
                                        All Categories
                                    </h2>

                                    <p className="text-xs text-[#849087] mt-1">
                                        Manage complaint types and their assigned departments.
                                    </p>
                                </div>

                                {categories.length === 0 ? (
                                    <p className="p-8 text-sm text-[#718077]">
                                        No categories found.
                                    </p>
                                ) : (
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left min-w-[750px]">
                                            <thead className="bg-[#f4f6f2] text-xs uppercase tracking-wide text-[#53645a]">
                                                <tr>
                                                    <th className="p-4">Name</th>
                                                    <th className="p-4">Department</th>
                                                    <th className="p-4">Description</th>
                                                    <th className="p-4">Status</th>
                                                    <th className="p-4">Actions</th>
                                                </tr>
                                            </thead>

                                            <tbody className="divide-y divide-[#edf0eb]">
                                                {categories.map(category => (
                                                    <tr
                                                        key={category.id}
                                                        className="hover:bg-[#fafbf8]"
                                                    >
                                                        <td className="p-4 text-sm font-semibold text-[#34483d]">
                                                            {category.name}
                                                        </td>

                                                        <td className="p-4 text-sm text-[#53645a]">
                                                            {getDepartmentName(category.department)}
                                                        </td>

                                                        <td className="p-4 text-sm text-[#718077]">
                                                            {category.description || '-'}
                                                        </td>

                                                        <td className="p-4">
                                                            <StatusLabel active={category.is_active} />
                                                        </td>

                                                        <td className="p-4">
                                                            <div className="flex flex-wrap gap-4">
                                                                <ActionButton
                                                                    onClick={() => handleEditCategory(category)}
                                                                >
                                                                    Edit
                                                                </ActionButton>

                                                                <ActionButton
                                                                    color="orange"
                                                                    onClick={() => handleToggleCategory(category)}
                                                                >
                                                                    {category.is_active ? 'Deactivate' : 'Activate'}
                                                                </ActionButton>

                                                                <ActionButton
                                                                    color="red"
                                                                    onClick={() => handleDeleteCategory(category)}
                                                                >
                                                                    Delete
                                                                </ActionButton>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </section>
                        </>
                    )}
                </>
            )}
        </div>
    )
}

export default ManageDepartments
