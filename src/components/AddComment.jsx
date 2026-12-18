import { useState } from "react";
import api from "../api/axios";

function AddComment({ postId, onCommentAdded }) {
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!content.trim()) {
      setError("Write a comment first");
      return;
    }

    const data = new FormData();
    data.append("content", content);

    setLoading(true);
    try {
      await api.post(`/posts/${postId}/comments`, data);
      setContent("");
      onCommentAdded();
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="post-card" onSubmit={handleSubmit}>
      <textarea
        placeholder="Write a comment..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button type="submit" disabled={loading}>
        {loading ? "Sending..." : "Comment"}
      </button>
    </form>
  );
}

export default AddComment;