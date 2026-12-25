import { Routes, Route } from 'react-router-dom'

// Layouts
import PublicLayout from './layouts/PublicLayout'
import DashboardLayout from './layouts/DashboardLayout'

// Public Pages
import Home from './pages/Home'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'

// Dashboard Pages
import CitizenDashboard from './pages/citizen/CitizenDashboard'
import WorkerDashboard from './pages/worker/WorkerDashboard'
import AssignedComplaints from './pages/worker/complaints/AssignedComplaints'
import WorkerComplaintDetails from './pages/worker/complaints/WorkerComplaintDetails'
import AdminDashboard from './pages/admin/AdminDashboard'
import AllComplaints from './pages/admin/complaints/AllComplaints'
import AdminComplaintDetails from './pages/admin/complaints/AdminComplaintDetails'
import WorkHistory from './pages/worker/history/WorkHistory'

// Route Protection
import ProtectedRoute from './routes/ProtectedRoute'
import ManageWorkers from './pages/admin/workers/ManageWorkers'
import MyComplaints from './pages/citizen/complaints/MyComplaints'
import ComplaintDetails from './pages/citizen/complaints/ComplaintDetails'
import ReportComplaint from './pages/citizen/complaints/ReportComplaint'
import ManageDepartments from './pages/admin/departments/ManageDepartments'

function App() {
  return (
    <Routes>

      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Citizen Dashboard */}
      <Route element={<ProtectedRoute allowedRoles={['CITIZEN']} />}>
        <Route element={<DashboardLayout />}>
          <Route
            path="/citizen/dashboard"
            element={<CitizenDashboard />}
          />
          <Route
            path="/citizen/complaints"
            element={<MyComplaints />} />

          <Route
            path="/citizen/complaints/:id"
            element={<ComplaintDetails />}
          />

          <Route
            path="/citizen/report"
            element={<ReportComplaint />} />

        </Route>
      </Route>

      {/* Worker Dashboard */}
      <Route element={<ProtectedRoute allowedRoles={['WORKER']} />}>
        <Route element={<DashboardLayout />}>
          <Route
            path="/worker/dashboard"
            element={<WorkerDashboard />}
          />
          <Route
            path="/worker/history"
            element={<WorkHistory />}
          />
          <Route
            path="/worker/complaints"
            element={<AssignedComplaints />}
          />
          <Route
            path="/worker/complaints/:id"
            element={<WorkerComplaintDetails />}
          />
        </Route>
      </Route>

      {/* Admin Dashboard */}
      <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
        <Route element={<DashboardLayout />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route
            path="/admin/workers"
            element={<ManageWorkers />}
          />
          <Route
            path="/admin/departments"
            element={<ManageDepartments />}
          />
          <Route path="/admin/complaints" element={<AllComplaints />} />

          <Route
            path="/admin/complaints/:id"
            element={<AdminComplaintDetails />}
          />
        </Route>
      </Route>

    </Routes>
  )
}

export default App