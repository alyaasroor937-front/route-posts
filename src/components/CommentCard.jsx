function CommentCard({ comment, onDelete }) {
  const currentUser = JSON.parse(localStorage.getItem("user") || "null");
  const isOwner = currentUser?._id === comment.commentCreator._id;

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
        <p>{comment.content}</p>

        {isOwner && (
          <button className="delete-btn" onClick={() => onDelete(comment._id)}>
            Delete
          </button>
        )}
      </div>
    </div>
  );
}

export default CommentCard;