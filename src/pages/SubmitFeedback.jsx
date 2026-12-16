
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { submitFeedback } from "../api/feedbackService";
import "./SubmitFeedback.css";

function SubmitFeedback() {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(5);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!subject.trim() || !message.trim()) {
      setError("Please complete all fields.");
      return;
    }

    setLoading(true);

    try {
      await submitFeedback({
        subject: subject.trim(),
        message: message.trim(),
        rating,
      });

      setSuccess("Your feedback has been submitted successfully!");

      setSubject("");
      setMessage("");
      setRating(5);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to submit feedback."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="submit-page">
      <nav className="submit-navbar">
        <h2 onClick={() => navigate("/dashboard")}>FeedbackHub</h2>
        <button onClick={() => navigate("/dashboard")}>
          Back to Dashboard
        </button>
      </nav>

      <main className="submit-content">
        <div className="submit-heading">
          <span className="submit-tag">YOUR VOICE MATTERS</span>
          <h1>Share Your Feedback</h1>
          <p>
            Help us improve by sharing your experience and suggestions.
          </p>
        </div>

        <section className="submit-card">
          <div className="submit-card-heading">
            <h2>Feedback Form</h2>
            <p>All fields are required.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="submit-field">
              <label htmlFor="subject">Feedback Subject</label>
              <input
                id="subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Application Experience"
                maxLength={100}
                required
              />
            </div>

            <div className="submit-field">
              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your experience..."
                rows={6}
                required
              />
              <small>{message.length} characters</small>
            </div>

            <div className="submit-field">
              <label htmlFor="rating">Your Rating</label>
              <select
                id="rating"
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
              >
                {[5, 4, 3, 2, 1].map((value) => (
                  <option key={value} value={value}>
                    {"★".repeat(value)}{"☆".repeat(5 - value)} ({value}/5)
                  </option>
                ))}
              </select>
            </div>

            {error && <div className="submit-alert error">{error}</div>}
            {success && (
              <div className="submit-alert success">{success}</div>
            )}

            <button
              type="submit"
              className="submit-button"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit Feedback →"}
            </button>
          </form>
        </section>

        <p className="submit-footer">
          Thank you for helping us make FeedbackHub better.
        </p>
      </main>
    </div>
  );
}

export default SubmitFeedback;
