import { useState } from "react";

function CommentCard({ comment, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newContent, setNewContent] = useState(comment.content);

  const currentUser = JSON.parse(localStorage.getItem("user") || "null");
  const isOwner = currentUser?._id === comment.commentCreator._id;

  async function handleSave() {
    if (!newContent.trim()) return;

    const success = await onUpdate(comment._id, newContent);
    if (success) {
      setIsEditing(false);
    }
  }

  function handleCancel() {
    setNewContent(comment.content);
    setIsEditing(false);
  }

  return (
    <div className="comment-card">
      <img
        className="avatar"
        src={comment.commentCreator.photo}
        alt={comment.commentCreator.name}
      />
      <div className="comment-content">
        <h4>{comment.commentCreator.name}</h4>
        <small>{new Date(comment.createdAt).toLocaleString()}</small>

        {isEditing ? (
          <>
            <textarea
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
            />
            <div className="comment-actions">
              <button onClick={handleSave}>Save</button>
              <button onClick={handleCancel}>Cancel</button>
            </div>
          </>
        ) : (
          <>
            <p>{comment.content}</p>
            {isOwner && (
              <div className="comment-actions">
                <button onClick={() => setIsEditing(true)}>Edit</button>
                <button className="delete-btn" onClick={() => onDelete(comment._id)}>
                  Delete
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default CommentCard;