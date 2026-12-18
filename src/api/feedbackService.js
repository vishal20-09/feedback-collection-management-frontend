
import api from "./client";

// Submit feedback
export const submitFeedback = async (feedbackData) => {
  const response = await api.post("/feedback", feedbackData);
  return response.data;
};

// Get feedback submitted by the logged-in user
export const getMyFeedback = async () => {
  const response = await api.get("/feedback/my");
  return response.data;
};

// Update existing feedback
export const updateFeedback = async (id, feedbackData) => {
  const response = await api.put(`/feedback/${id}`, feedbackData);
  return response.data;
};

// Delete feedback submitted by the logged-in user
export const deleteFeedback = async (id) => {
  const response = await api.delete(`/feedback/${id}`);
  return response.data;
};

// Admin: Get all feedback
export const getAllFeedback = async () => {
  const response = await api.get("/admin/feedback");
  return response.data;
};

// Admin: Get feedback by ID
export const getFeedbackById = async (id) => {
  const response = await api.get(`/admin/feedback/${id}`);
  return response.data;
};
