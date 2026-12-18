import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import PostCard from "../components/PostCard";
import AddComment from "../components/AddComment";
import CommentCard from "../components/CommentCard";

function PostDetails() {
  const { postId } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function getPost() {
    try {
      const res = await api.get(`/posts/${postId}`);
      setPost(res.data.data.post);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  async function getComments() {
    try {
      const res = await api.get(`/posts/${postId}/comments`);
      setComments(res.data.data.comments);
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  }

  function refresh() {
    getPost();
    getComments();
  }

  async function handleDeleteComment(commentId) {
    if (!window.confirm("Delete this comment?")) return;

    try {
      await api.delete(`/posts/${postId}/comments/${commentId}`);
      refresh();
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    }
  }

  async function handleUpdateComment(commentId, content) {
    const data = new FormData();
    data.append("content", content);

    try {
      await api.put(`/posts/${postId}/comments/${commentId}`, data);
      getComments();
      return true;
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
      return false;
    }
  }

  useEffect(() => {
    refresh();
  }, [postId]);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div className="posts-container">
      <PostCard
        post={post}
        showDetailsLink={false}
        onChanged={getPost}
        onDeleted={() => navigate("/")}
      />
      <AddComment postId={postId} onCommentAdded={refresh} />

      {comments.length === 0 ? (
        <p>No comments yet</p>
      ) : (
        comments.map((comment) => (
          <CommentCard
            key={comment._id}
            comment={comment}
            onDelete={handleDeleteComment}
            onUpdate={handleUpdateComment}
          />
        ))
      )}
    </div>
  );
}

export default PostDetails;