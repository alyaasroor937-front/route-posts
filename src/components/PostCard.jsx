import { Link } from "react-router-dom";

function PostCard({ post, showDetailsLink = true }) {
  return (
    <div className="post-card">
      <div className="post-header">
        <img className="avatar" src={post.user.photo} alt={post.user.name} />
        <div>
          <h3>{post.user.name}</h3>
          <small>{new Date(post.createdAt).toLocaleString()}</small>
        </div>
      </div>

      <p className="post-body">{post.body}</p>

      {post.image && <img className="post-image" src={post.image} alt="post" />}

      <div className="post-stats">
        <span>👍 {post.likesCount}</span>
        <span>💬 {post.commentsCount}</span>
        <span>🔁 {post.sharesCount}</span>
      </div>

      {showDetailsLink && <Link to={`/posts/${post._id}`}>View details</Link>}
    </div>
  );
}

export default PostCard;