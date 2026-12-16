
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";
import "./UserDashboard.css";

function UserDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="user-page">
      <nav className="user-navbar">
        <h2>FeedbackHub</h2>

        <div className="user-nav-right">
          <span>{user?.name || "User"}</span>
          <span className="user-role">USER</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <main className="user-content">
        <section className="user-heading">
          <span className="user-eyebrow">YOUR VOICE MATTERS</span>
          <h1>Welcome, {user?.name || "User"}!</h1>
          <p>
            Share your experience, manage your feedback, and help us improve.
          </p>
        </section>

        <section className="user-stats">
          <div className="user-stat-card">
            <span>Your Account</span>
            <h2>Active</h2>
            <p>Successfully logged in</p>
          </div>

          <div className="user-stat-card">
            <span>Your Role</span>
            <h2>USER</h2>
            <p>Feedback contributor</p>
          </div>
        </section>

        <section className="user-actions">
          <div className="user-action-card">
            <div className="user-card-icon">✍️</div>
            <h2>Submit Feedback</h2>
            <p>
              Share your thoughts, suggestions, and experiences with us.
              Your feedback helps us improve.
            </p>
            <button onClick={() => navigate("/submit-feedback")}>
              Submit Feedback →
            </button>
          </div>

          <div className="user-action-card">
            <div className="user-card-icon">📋</div>
            <h2>My Feedback</h2>
            <p>
              View all your submitted feedback, check ratings, and edit
              submissions within the allowed 15-minute period.
            </p>
            <button onClick={() => navigate("/my-feedback")}>
              View My Feedback →
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default UserDashboard;
