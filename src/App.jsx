
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./auth/AuthContext";

import Login from "./pages/Login";
import Register from "./pages/Register";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import SubmitFeedback from "./pages/SubmitFeedback";
import MyFeedback from "./pages/MyFeedback";

function AppRoutes() {
  const { isAuthenticated, user } = useAuth();

  const isAdmin = user?.role === "ADMIN";
  const isUser = user?.role === "USER";

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />

      <Route
        path="/login"
        element={
          isAuthenticated
            ? <Navigate to={isAdmin ? "/admin-dashboard" : "/dashboard"} />
            : <Login />
        }
      />

      <Route
        path="/register"
        element={isAuthenticated ? <Navigate to="/dashboard" /> : <Register />}
      />

      <Route
        path="/dashboard"
        element={isAuthenticated && isUser ? <UserDashboard /> : <Navigate to="/login" />}
      />

      <Route
        path="/admin-dashboard"
        element={isAuthenticated && isAdmin ? <AdminDashboard /> : <Navigate to="/login" />}
      />

      <Route
        path="/submit-feedback"
        element={isAuthenticated && isUser ? <SubmitFeedback /> : <Navigate to="/login" />}
      />

      <Route
        path="/my-feedback"
        element={isAuthenticated && isUser ? <MyFeedback /> : <Navigate to="/login" />}
      />

      <Route path="*" element={<Navigate to="/" />} />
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
