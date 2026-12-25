import { Navigate, Outlet } from 'react-router-dom'
import { useContext } from 'react'
import AuthContext from '../context/AuthContext'

function ProtectedRoute({ allowedRoles }) {

  const { user, isAuthenticated } = useContext(AuthContext)

  // Check whether user is logged in
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  // Check whether user's role is allowed
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}

export default ProtectedRoute