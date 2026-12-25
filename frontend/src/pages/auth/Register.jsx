
import { useState } from 'react'
import { Link } from 'react-router-dom'
import API from '../../services/api'

function Register() {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
    })

    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        setError('')
        setSuccess('')

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match')
            return
        }

        setLoading(true)

        try {
            await API.post('auth/register/', {
                username: formData.username,
                email: formData.email,
                phone: formData.phone,
                password: formData.password,
            })

            setSuccess('Registration successful! You can now login.')

            setFormData({
                username: '',
                email: '',
                phone: '',
                password: '',
                confirmPassword: '',
            })

        } catch (err) {
            const data = err.response?.data

            if (data) {
                setError(JSON.stringify(data))
            } else {
                setError('Unable to connect to server.')
            }

        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex min-h-[75vh] items-center justify-center px-4 py-12 md:px-8">

            <div className="grid w-full max-w-5xl overflow-hidden border border-[#e3e7df] bg-white md:grid-cols-2">

                {/* Information panel */}
                <div className="flex flex-col justify-between bg-[#173f38] p-8 text-white md:p-10">

                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b7cdbd]">
                            CivicTrack Portal
                        </p>

                        <div className="mt-10 md:mt-14">
                            <h1 className="text-3xl font-bold leading-tight md:text-4xl">
                                Be Part of a Better City
                            </h1>

                            <p className="mt-5 max-w-sm text-sm leading-7 text-[#d0ded4]">
                                Join your community in reporting civic issues, tracking their resolution and helping build cleaner, safer and better-managed neighbourhoods.
                            </p>
                        </div>

                        <div className="mt-8 space-y-4">
                            <div className="border-l-2 border-[#91b29c] pl-4">
                                <p className="text-sm font-semibold text-white">
                                    Report Issues
                                </p>
                                <p className="mt-1 text-xs text-[#c0d2c6]">
                                    Bring local problems to the attention of administrators.
                                </p>
                            </div>

                            <div className="border-l-2 border-[#91b29c] pl-4">
                                <p className="text-sm font-semibold text-white">
                                    Track Progress
                                </p>
                                <p className="mt-1 text-xs text-[#c0d2c6]">
                                    Follow the progress of your submitted complaints.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-10 border-t border-[#426457] pt-5">
                        <p className="text-sm text-[#d0ded4]">
                            Making cities better, one complaint at a time.
                        </p>
                    </div>

                </div>

                {/* Registration form */}
                <div className="p-7 md:p-10">

                    <div className="mb-7">
                        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#66816f]">
                            New Citizen Account
                        </p>

                        <h2 className="mt-2 text-2xl font-bold text-[#263a32]">
                            Create Your Account
                        </h2>

                        <p className="mt-2 text-sm text-[#718078]">
                            Enter your details to get started with CivicTrack.
                        </p>
                    </div>

                    {/* Messages */}
                    {error && (
                        <div className="mb-5 border-l-4 border-red-600 bg-red-50 px-4 py-3 text-sm text-red-800">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="mb-5 border-l-4 border-[#35684f] bg-[#edf4ed] px-4 py-3 text-sm text-[#285b45]">
                            {success}
                            <div className="mt-2">
                                <Link
                                    to="/login"
                                    className="font-semibold underline"
                                >
                                    Go to Login
                                </Link>
                            </div>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#34483d]">
                                Username <span className="text-red-600">*</span>
                            </label>

                            <input
                                type="text"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                required
                                placeholder="Choose a username"
                                className="w-full border border-[#dce2d9] bg-[#fafbf8] px-4 py-2.5 text-sm text-[#263a32] outline-none transition placeholder:text-[#a0aaa2] focus:border-[#35684f] focus:ring-1 focus:ring-[#35684f]"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#34483d]">
                                Email Address <span className="text-red-600">*</span>
                            </label>

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                placeholder="Enter your email"
                                className="w-full border border-[#dce2d9] bg-[#fafbf8] px-4 py-2.5 text-sm text-[#263a32] outline-none transition placeholder:text-[#a0aaa2] focus:border-[#35684f] focus:ring-1 focus:ring-[#35684f]"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#34483d]">
                                Phone Number
                            </label>

                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Enter your phone number"
                                className="w-full border border-[#dce2d9] bg-[#fafbf8] px-4 py-2.5 text-sm text-[#263a32] outline-none transition placeholder:text-[#a0aaa2] focus:border-[#35684f] focus:ring-1 focus:ring-[#35684f]"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#34483d]">
                                Password <span className="text-red-600">*</span>
                            </label>

                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                placeholder="Create a password"
                                className="w-full border border-[#dce2d9] bg-[#fafbf8] px-4 py-2.5 text-sm text-[#263a32] outline-none transition placeholder:text-[#a0aaa2] focus:border-[#35684f] focus:ring-1 focus:ring-[#35684f]"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#34483d]">
                                Confirm Password <span className="text-red-600">*</span>
                            </label>

                            <input
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                                placeholder="Confirm your password"
                                className="w-full border border-[#dce2d9] bg-[#fafbf8] px-4 py-2.5 text-sm text-[#263a32] outline-none transition placeholder:text-[#a0aaa2] focus:border-[#35684f] focus:ring-1 focus:ring-[#35684f]"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#285b45] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#173f38] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {loading ? 'Creating Account...' : 'Create Account'}
                        </button>

                    </form>

                    <div className="mt-6 border-t border-[#edf0eb] pt-5 text-center">
                        <p className="text-sm text-[#718078]">
                            Already have an account?{' '}
                            <Link
                                to="/login"
                                className="font-semibold text-[#285b45] hover:text-[#173f38] hover:underline"
                            >
                                Sign In
                            </Link>
                        </p>
                    </div>

                </div>

            </div>

        </div>
    )
}

export default Register
