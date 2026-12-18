
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getMyFeedback,
  updateFeedback,
  deleteFeedback,
} from "../api/feedbackService";
import "./MyFeedback.css";

const EDIT_TIME_LIMIT = 15 * 60 * 1000;
const CLOCK_SKEW_TOLERANCE = 5 * 60 * 1000;

function MyFeedback() {
  const [feedbackList, setFeedbackList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(5);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const loadFeedback = async () => {
    try {
      setError("");

      const data = await getMyFeedback();

      const list = Array.isArray(data)
        ? data
        : data.content || data.feedback || [];

      setFeedbackList(list);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load your feedback."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFeedback();
  }, []);

  // Check whether feedback can still be edited
  const canEdit = (createdAt) => {
    if (!createdAt) return false;

    const createdTime = new Date(createdAt).getTime();

    if (!Number.isFinite(createdTime)) return false;

    const elapsed = Date.now() - createdTime;

    return (
      elapsed >= -CLOCK_SKEW_TOLERANCE &&
      elapsed < EDIT_TIME_LIMIT
    );
  };

  const startEditing = (feedback) => {
    setEditingId(feedback.id || feedback._id);
    setSubject(feedback.subject || "");
    setMessage(feedback.message || "");
    setRating(Number(feedback.rating) || 5);
    setError("");
    setSuccess("");
  };

  const cancelEditing = () => {
    setEditingId(null);
    setSubject("");
    setMessage("");
    setRating(5);
    setError("");
  };

  // Update feedback
  const handleUpdate = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!subject.trim() || !message.trim()) {
      setError("Please complete all fields.");
      return;
    }

    if (
      !Number.isInteger(Number(rating)) ||
      Number(rating) < 1 ||
      Number(rating) > 5
    ) {
      setError("Rating must be between 1 and 5.");
      return;
    }

    setSaving(true);

    try {
      const updatedFeedback = await updateFeedback(
        editingId,
        {
          subject: subject.trim(),
          message: message.trim(),
          rating: Number(rating),
        }
      );

      setFeedbackList((previousList) =>
        previousList.map((item) =>
          (item.id || item._id) === editingId
            ? updatedFeedback
            : item
        )
      );

      setEditingId(null);
      setSubject("");
      setMessage("");
      setRating(5);

      setSuccess("Feedback updated successfully!");

      await loadFeedback();

    } catch (err) {
      console.error(
        "Feedback update error:",
        err.response?.data || err
      );

      setError(
        err.response?.data?.message ||
        "Unable to update feedback."
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete feedback
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this feedback? This action cannot be undone."
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");
    setDeletingId(id);

    try {
      await deleteFeedback(id);

      setFeedbackList((previousList) =>
        previousList.filter(
          (item) => (item.id || item._id) !== id
        )
      );

      if (editingId === id) {
        cancelEditing();
      }

      setSuccess("Feedback deleted successfully!");

    } catch (err) {
      console.error(
        "Feedback deletion error:",
        err.response?.data || err
      );

      setError(
        err.response?.data?.message ||
        "Unable to delete feedback."
      );
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div className="my-feedback-loading">
        <div className="loading-spinner"></div>
        <p>Loading your feedback...</p>
      </div>
    );
  }

  return (
    <div className="my-feedback-page">
      <nav className="my-feedback-navbar">
        <h2 onClick={() => navigate("/dashboard")}>
          FeedbackHub
        </h2>

        <button onClick={() => navigate("/dashboard")}>
          Back to Dashboard
        </button>
      </nav>

      <main className="my-feedback-content">
        <div className="my-feedback-heading">
          <span className="my-feedback-tag">
            YOUR CONTRIBUTIONS
          </span>

          <h1>My Feedback</h1>

          <p>
            View and manage all the feedback you've submitted.
          </p>
        </div>

        <div className="feedback-summary">
          <div>
            <span>Total Submissions</span>
            <h2>{feedbackList.length}</h2>
          </div>

          <div>
            <span>Average Rating</span>
            <h2>
              {feedbackList.length
                ? (
                    feedbackList.reduce(
                      (sum, item) =>
                        sum + Number(item.rating || 0),
                      0
                    ) / feedbackList.length
                  ).toFixed(1)
                : "0.0"}{" "}
              / 5
            </h2>
          </div>
        </div>

        {error && (
          <div className="my-feedback-alert error">
            {error}
          </div>
        )}

        {success && (
          <div className="my-feedback-alert success">
            {success}
          </div>
        )}

        {feedbackList.length === 0 ? (
          <section className="feedback-empty">
            <div className="empty-icon">✉</div>
            <h2>No feedback yet</h2>
            <p>Your submitted feedback will appear here.</p>

            <button
              onClick={() => navigate("/submit-feedback")}
            >
              Submit Your First Feedback
            </button>
          </section>
        ) : (
          <section className="my-feedback-list">
            {feedbackList.map((feedback) => {
              const id = feedback.id || feedback._id;
              const isEditing = editingId === id;
              const editable = canEdit(feedback.createdAt);
              const isDeleting = deletingId === id;

              return (
                <article
                  className="my-feedback-card"
                  key={id}
                >
                  {isEditing ? (
                    <form
                      onSubmit={handleUpdate}
                      className="edit-feedback-form"
                    >
                      <h2>Edit Feedback</h2>

                      <div className="edit-field">
                        <label>Subject</label>
                        <input
                          value={subject}
                          onChange={(e) =>
                            setSubject(e.target.value)
                          }
                          maxLength={100}
                          required
                        />
                      </div>

                      <div className="edit-field">
                        <label>Message</label>
                        <textarea
                          value={message}
                          onChange={(e) =>
                            setMessage(e.target.value)
                          }
                          rows={5}
                          required
                        />
                      </div>

                      <div className="edit-field">
                        <label>Rating</label>

                        <select
                          value={rating}
                          onChange={(e) =>
                            setRating(Number(e.target.value))
                          }
                        >
                          {[5, 4, 3, 2, 1].map((value) => (
                            <option
                              key={value}
                              value={value}
                            >
                              {value} Star
                              {value > 1 ? "s" : ""}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="edit-actions">
                        <button
                          type="submit"
                          disabled={saving}
                        >
                          {saving
                            ? "Saving..."
                            : "Save Changes"}
                        </button>

                        <button
                          type="button"
                          className="cancel-edit"
                          onClick={cancelEditing}
                          disabled={saving}
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  ) : (
                    <>
                      <div className="my-feedback-card-top">
                        <div>
                          <span className="feedback-label">
                            FEEDBACK
                          </span>

                          <h2>{feedback.subject}</h2>
                        </div>

                        <span className="my-rating">
                          ★ {feedback.rating}/5
                        </span>
                      </div>

                      <p className="my-feedback-message">
                        {feedback.message}
                      </p>

                      <div className="my-feedback-bottom">
                        <span>
                          Submitted:{" "}
                          {feedback.createdAt
                            ? new Date(
                                feedback.createdAt
                              ).toLocaleString()
                            : "Date unavailable"}
                        </span>

                        <div className="feedback-action-buttons">
                          {editable ? (
                            <button
                              className="edit-feedback-button"
                              onClick={() =>
                                startEditing(feedback)
                              }
                              disabled={isDeleting}
                            >
                              ✎ Edit Feedback
                            </button>
                          ) : (
                            <span className="expired-label">
                              Editing period expired
                            </span>
                          )}

                          <button
                            type="button"
                            className="delete-feedback-button"
                            onClick={() => handleDelete(id)}
                            disabled={isDeleting || deletingId !== null}
                          >
                            {isDeleting
                              ? "Deleting..."
                              : "🗑 Delete"}
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </article>
              );
            })}
          </section>
        )}
      </main>
    </div>
  );
}

export default MyFeedback;
