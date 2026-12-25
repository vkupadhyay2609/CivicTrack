
import { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../../services/api'
import AuthContext from '../../context/AuthContext'

function Login() {
    const { login } = useContext(AuthContext)
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        username: '',
        password: '',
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
        setLoading(true)

        try {
            // Get JWT tokens
            const response = await API.post('auth/login/', formData)

            const accessToken = response.data.access
            const refreshToken = response.data.refresh

            // Fetch user profile
            const profileResponse = await API.get('auth/profile/', {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                },
            })

            // Store user and tokens
            login(
                profileResponse.data,
                accessToken,
                refreshToken
            )

            // Role-based navigation
            if (profileResponse.data.role === 'CITIZEN') {
                navigate('/citizen/dashboard')
            } else if (profileResponse.data.role === 'WORKER') {
                navigate('/worker/dashboard')
            } else if (profileResponse.data.role === 'ADMIN') {
                navigate('/admin/dashboard')
            }

            setSuccess(
                `Welcome back, ${profileResponse.data.username}!`
            )

        } catch (err) {
            localStorage.removeItem('access')
            localStorage.removeItem('refresh')
            localStorage.removeItem('user')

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

                {/* Left information panel */}
                <div className="relative flex flex-col justify-between bg-[#173f38] p-8 text-white md:p-10">

                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b7cdbd]">
                            CivicTrack Portal
                        </p>

                        <div className="mt-12">
                            <h1 className="text-3xl font-bold leading-tight md:text-4xl">
                                Welcome Back
                            </h1>

                            <p className="mt-5 max-w-sm text-sm leading-7 text-[#d0ded4]">
                                Access your civic account to report local issues, monitor complaint progress and contribute towards better communities.
                            </p>
                        </div>
                    </div>

                    <div className="mt-12 border-t border-[#426457] pt-5">
                        <p className="text-sm font-medium text-[#d0ded4]">
                            Making cities better, one complaint at a time.
                        </p>
                    </div>

                </div>

                {/* Login form */}
                <div className="p-7 md:p-10">

                    <div className="mb-8">
                        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#66816f]">
                            Account Access
                        </p>

                        <h2 className="mt-2 text-2xl font-bold text-[#263a32]">
                            Sign in to your account
                        </h2>

                        <p className="mt-2 text-sm text-[#718078]">
                            Enter your credentials to continue.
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
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#34483d]">
                                Username
                            </label>

                            <input
                                type="text"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                required
                                placeholder="Enter your username"
                                className="w-full border border-[#dce2d9] bg-[#fafbf8] px-4 py-3 text-sm text-[#263a32] outline-none transition placeholder:text-[#a0aaa2] focus:border-[#35684f] focus:ring-1 focus:ring-[#35684f]"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#34483d]">
                                Password
                            </label>

                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                placeholder="Enter your password"
                                className="w-full border border-[#dce2d9] bg-[#fafbf8] px-4 py-3 text-sm text-[#263a32] outline-none transition placeholder:text-[#a0aaa2] focus:border-[#35684f] focus:ring-1 focus:ring-[#35684f]"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#285b45] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#173f38] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {loading ? 'Signing in...' : 'Sign In'}
                        </button>

                    </form>

                    <div className="mt-7 border-t border-[#edf0eb] pt-6 text-center">
                        <p className="text-sm text-[#718078]">
                            Don't have an account?{' '}
                            <Link
                                to="/register"
                                className="font-semibold text-[#285b45] hover:text-[#173f38] hover:underline"
                            >
                                Create an account
                            </Link>
                        </p>
                    </div>

                </div>

            </div>

        </div>
    )
}

export default Login
