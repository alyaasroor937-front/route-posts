import { useState } from "react";
import api from "../api/axios";

function AddPost({ onPostCreated }) {
  const [body, setBody] = useState("");
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setError("");

    if (!body.trim() && !image) {
      setError("Write something or add an image");
      return;
    }

    const data = new FormData();
    data.append("body", body);
    if (image) {
      data.append("image", image);
    }

    setLoading(true);
    try {
      await api.post("/posts", data);
      setBody("");
      setImage(null);
      form.reset();
      onPostCreated();
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="post-card" onSubmit={handleSubmit}>
      <textarea
        placeholder="What's on your mind?"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />

      <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button type="submit" disabled={loading}>
        {loading ? "Posting..." : "Post"}
      </button>
    </form>
  );
}

export default AddPost;