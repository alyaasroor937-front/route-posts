import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

function PostCard({ post, showDetailsLink = true, onChanged, onDeleted }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newBody, setNewBody] = useState(post.body);
  const [saving, setSaving] = useState(false);

  const currentUser = JSON.parse(localStorage.getItem("user") || "null");
  const isOwner = currentUser?._id === post.user._id;

  async function handleSave() {
    if (!newBody.trim()) return;

    const data = new FormData();
    data.append("body", newBody);

    setSaving(true);
    try {
      await api.put(`/posts/${post._id}`, data);
      setIsEditing(false);
      onChanged();
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!window.confirm("Delete this post?")) return;

    try {
      await api.delete(`/posts/${post._id}`);
      if (onDeleted) {
        onDeleted();
      } else {
        onChanged();
      }
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    }
  }

  function handleCancel() {
    setNewBody(post.body);
    setIsEditing(false);
  }

  return (
    <div className="post-card">
      <div className="post-header">
        <img className="avatar" src={post.user.photo} alt={post.user.name} />
        <div>
          <h3>{post.user.name}</h3>
          <small>{new Date(post.createdAt).toLocaleString()}</small>
        </div>
      </div>

      {isEditing ? (
        <>
          <textarea
            value={newBody}
            onChange={(e) => setNewBody(e.target.value)}
          />
          <div className="comment-actions">
            <button onClick={handleSave} disabled={saving}>
              {saving ? "Saving..." : "Save"}
            </button>
            <button onClick={handleCancel}>Cancel</button>
          </div>
        </>
      ) : (
        <p className="post-body">{post.body}</p>
      )}

      {post.image && <img className="post-image" src={post.image} alt="post" />}

      <div className="post-stats">
        <span>👍 {post.likesCount}</span>
        <span>💬 {post.commentsCount}</span>
        <span>🔁 {post.sharesCount}</span>
      </div>

      <div className="comment-actions">
        {showDetailsLink && <Link to={`/posts/${post._id}`}>View details</Link>}
        {isOwner && !isEditing && (
          <>
            <button onClick={() => setIsEditing(true)}>Edit</button>
            <button className="delete-btn" onClick={handleDelete}>
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default PostCard;