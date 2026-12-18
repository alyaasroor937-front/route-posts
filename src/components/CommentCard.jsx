function CommentCard({ comment }) {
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
      </div>
    </div>
  );
}

export default CommentCard;