
import { Link, useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import AuthContext from '../../context/AuthContext'

function Navbar() {
    const { user, isAuthenticated, logout } = useContext(AuthContext)
    const navigate = useNavigate()

    const handleLogout = () => {
        logout()
        navigate('/login')
    }

    return (
        <nav className="sticky top-0 z-50 border-b border-[#e3e7df] bg-[#fafbf8] px-5 py-4 md:px-8">

            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">

                {/* Brand */}
                <Link to="/" className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center bg-[#285b45] text-lg font-bold text-white">
                        C
                    </div>

                    <div>
                        <h1 className="text-xl font-bold tracking-tight text-[#263a32]">
                            CivicTrack
                        </h1>
                        <p className="hidden text-[10px] font-medium uppercase tracking-[0.15em] text-[#718078] sm:block">
                            Civic Service Portal
                        </p>
                    </div>
                </Link>

                {/* Navigation */}
                <div className="flex items-center gap-4 md:gap-7">

                    <Link
                        to="/"
                        className="text-sm font-medium text-[#52645a] transition hover:text-[#285b45]"
                    >
                        Home
                    </Link>

                    {isAuthenticated ? (
                        <>
                            <span className="hidden text-sm text-[#52645a] sm:inline">
                                Welcome, <span className="font-semibold text-[#263a32]">{user?.username}</span>
                            </span>

                            <button
                                onClick={handleLogout}
                                className="border border-[#a34d42] px-4 py-2 text-sm font-semibold text-[#a34d42] transition hover:bg-[#a34d42] hover:text-white"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                to="/login"
                                className="text-sm font-medium text-[#52645a] transition hover:text-[#285b45]"
                            >
                                Login
                            </Link>

                            <Link
                                to="/register"
                                className="bg-[#285b45] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#173f38]"
                            >
                                Register
                            </Link>
                        </>
                    )}

                </div>

            </div>

        </nav>
    )
}

export default Navbar
