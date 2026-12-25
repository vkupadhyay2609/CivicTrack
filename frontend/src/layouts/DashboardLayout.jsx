
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import AuthContext from '../context/AuthContext'

function DashboardLayout() {

  const { user, logout } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const role = user?.role

  const navigation = {
    CITIZEN: [
      { name: 'Dashboard', path: '/citizen/dashboard', icon: '⌂' },
      { name: 'My Complaints', path: '/citizen/complaints', icon: '▤' },
      { name: 'Report an Issue', path: '/citizen/report', icon: '+' },
    ],

    WORKER: [
      { name: 'Dashboard', path: '/worker/dashboard', icon: '⌂' },
      { name: 'Assigned Complaints', path: '/worker/complaints', icon: '▤' },
      { name: 'Work History', path: '/worker/history', icon: '◷' },
    ],

    ADMIN: [
      { name: 'Dashboard', path: '/admin/dashboard', icon: '⌂' },
      { name: 'All Complaints', path: '/admin/complaints', icon: '▤' },
      { name: 'Manage Workers', path: '/admin/workers', icon: '♙' },
      { name: 'Departments', path: '/admin/departments', icon: '▦' },
    ],
  }

  const roleName = {
    CITIZEN: 'Citizen Portal',
    WORKER: 'Field Staff Portal',
    ADMIN: 'Administration',
  }

  return (
    <div className="min-h-screen bg-[#f4f5f1] md:flex">

      {/* Sidebar */}
      <aside className="w-full md:w-[260px] md:min-h-screen bg-[#173f38] text-white flex flex-col shrink-0">

        {/* Brand */}
        <div className="px-6 py-7 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#d8e8d8] text-[#173f38] flex items-center justify-center font-bold text-lg">
              C
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-wide">
                CivicTrack
              </h1>
              <p className="text-xs text-[#b9ccc4] mt-0.5">
                Public Service Portal
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="px-4 py-7 flex-1">

          <p className="px-3 mb-4 text-[11px] font-semibold uppercase tracking-[1.5px] text-[#9db7ac]">
            Main Menu
          </p>

          <nav className="flex flex-row md:flex-col gap-2 overflow-x-auto">

            {navigation[role]?.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-3 rounded-md text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-[#dce9dc] text-[#173f38]'
                      : 'text-[#d0ddd7] hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <span className="w-6 text-center text-lg">
                  {item.icon}
                </span>

                {item.name}
              </NavLink>
            ))}

          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="hidden md:block px-6 py-5 border-t border-white/10">
          <p className="text-xs text-[#a9c0b5]">
            CivicTrack
          </p>
          <p className="text-xs text-[#a9c0b5] mt-1">
            Community. Accountability. Action.
          </p>
        </div>

      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0">

        {/* Header */}
        <header className="bg-white border-b border-[#e4e7df] px-5 md:px-8 py-4">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#718078]">
                {roleName[role] || 'Portal'}
              </p>

              <h2 className="text-xl font-semibold text-[#263a32] mt-1">
                Welcome, {user?.username}
              </h2>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-4">

              <div className="flex items-center gap-3">

                <div className="w-10 h-10 rounded-full bg-[#e4eee5] text-[#285b45] flex items-center justify-center font-semibold">
                  {user?.username?.charAt(0)?.toUpperCase() || 'U'}
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#263a32]">
                    {user?.username}
                  </p>
                  <p className="text-xs text-[#78857e]">
                    {role}
                  </p>
                </div>

              </div>

              <button
                onClick={handleLogout}
                className="border border-[#d8dfd8] text-[#46564d] px-4 py-2 rounded-md text-sm font-medium hover:bg-[#f3f5f1] hover:text-red-700 transition"
              >
                Sign Out
              </button>

            </div>

          </div>

        </header>

        {/* Page Content */}
        <main className="p-5 md:p-8">
          <Outlet />
        </main>

      </div>

    </div>
  )
}

export default DashboardLayout
