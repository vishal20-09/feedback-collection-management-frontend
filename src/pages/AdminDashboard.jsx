import "./AdminDashboard.css";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllFeedback } from "../api/feedbackService";
import { useAuth } from "../auth/AuthContext";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [feedbackList, setFeedbackList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState("ALL");

  const navigate = useNavigate();
  const { user, logout } = useAuth();

  useEffect(() => {
    const loadFeedback = async () => {
      try {
        const data = await getAllFeedback();
        setFeedbackList(Array.isArray(data) ? data : data.content || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load feedback."
        );
      } finally {
        setLoading(false);
      }
    };

    loadFeedback();
  }, []);

  const averageRating = useMemo(() => {
    if (!feedbackList.length) return "0.0";

    const total = feedbackList.reduce(
      (sum, feedback) => sum + Number(feedback.rating || 0),
      0
    );

    return (total / feedbackList.length).toFixed(1);
  }, [feedbackList]);

  const filteredFeedback = useMemo(() => {
    return feedbackList.filter((feedback) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        (feedback.subject || "").toLowerCase().includes(searchText) ||
        (feedback.message || "").toLowerCase().includes(searchText) ||
        (feedback.userId || "").toLowerCase().includes(searchText);

      const matchesRating =
        ratingFilter === "ALL" ||
        Number(feedback.rating) === Number(ratingFilter);

      return matchesSearch && matchesRating;
    });
  }, [feedbackList, search, ratingFilter]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="admin-page">
      <nav className="admin-navbar">
        <h2>FeedbackHub</h2>

        <div className="admin-nav-right">
          <span>{user?.name || "Administrator"}</span>
          <span className="admin-role">ADMIN</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <main className="admin-content">
        <div className="admin-heading">
          <div>
            <span className="admin-eyebrow">ADMINISTRATION</span>
            <h1>Admin Dashboard</h1>
            <p>Monitor and manage all submitted feedback.</p>
          </div>
        </div>

        <section className="admin-stats">
          <div className="admin-stat-card">
            <span>Total Submissions</span>
            <h2>{feedbackList.length}</h2>
            <p>All feedback records</p>
          </div>

          <div className="admin-stat-card">
            <span>Average Rating</span>
            <h2>{averageRating} / 5</h2>
            <p>Overall user satisfaction</p>
          </div>

          <div className="admin-stat-card">
            <span>Five Star Reviews</span>
            <h2>
              {feedbackList.filter(
                (feedback) => Number(feedback.rating) === 5
              ).length}
            </h2>
            <p>Excellent ratings</p>
          </div>

          <div className="admin-stat-card">
            <span>Filtered Results</span>
            <h2>{filteredFeedback.length}</h2>
            <p>Matching feedback records</p>
          </div>
        </section>

        <section className="admin-feedback-section">
          <div className="admin-section-heading">
            <div>
              <h2>All Submitted Feedback</h2>
              <p>Review feedback submitted by registered users.</p>
            </div>
          </div>

          <div className="admin-filters">
            <input
              type="text"
              placeholder="Search subject, message or user ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={ratingFilter}
              onChange={(e) => setRatingFilter(e.target.value)}
            >
              <option value="ALL">All Ratings</option>
              {[5, 4, 3, 2, 1].map((rating) => (
                <option key={rating} value={rating}>
                  {rating} Stars
                </option>
              ))}
            </select>
          </div>

          {loading && <p className="admin-message">Loading feedback...</p>}

          {error && <p className="admin-error">{error}</p>}

          {!loading && !error && filteredFeedback.length === 0 && (
            <div className="admin-empty">
              <h3>No feedback found</h3>
              <p>Try changing your search or rating filter.</p>
            </div>
          )}

          <div className="admin-feedback-grid">
            {filteredFeedback.map((feedback) => (
              <article className="admin-feedback-card" key={feedback.id}>
                <div className="admin-feedback-top">
                  <span className="admin-feedback-label">USER FEEDBACK</span>
                  <span className="admin-rating">
                    ★ {feedback.rating}/5
                  </span>
                </div>

                <h3>{feedback.subject}</h3>
                <p className="admin-feedback-message">{feedback.message}</p>

                <div className="admin-feedback-meta">
                  <p>
                    <strong>User ID:</strong> {feedback.userId}
                  </p>
                  <p>
                    <strong>Submitted:</strong>{" "}
                    {feedback.createdAt
                      ? new Date(feedback.createdAt).toLocaleString()
                      : "Not available"}
                  </p>
                </div>

                <div className="admin-readonly">
                  <span>Read-only</span>
                  <span>Administrator view</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;
