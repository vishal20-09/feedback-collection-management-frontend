
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { useAuth } from "./auth/AuthContext";
import ProtectedRoute from "./routes/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import SubmitFeedback from "./pages/SubmitFeedback";
import MyFeedback from "./pages/MyFeedback";

function AppRoutes() {
  const { isAuthenticated, user } = useAuth();

  return (
    <Routes>
      {/* Public routes */}
      <Route
        path="/login"
        element={
          isAuthenticated
            ? <Navigate to={user?.role === "ADMIN" ? "/admin-dashboard" : "/dashboard"} replace />
            : <Login />
        }
      />

      <Route
        path="/register"
        element={
          isAuthenticated
            ? <Navigate to={user?.role === "ADMIN" ? "/admin-dashboard" : "/dashboard"} replace />
            : <Register />
        }
      />

      {/* USER routes */}
      <Route element={<ProtectedRoute allowedRole="USER" />}>
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/submit-feedback" element={<SubmitFeedback />} />
        <Route path="/my-feedback" element={<MyFeedback />} />
      </Route>

      {/* ADMIN routes */}
      <Route element={<ProtectedRoute allowedRole="ADMIN" />}>
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
      </Route>

      {/* Default routes */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
