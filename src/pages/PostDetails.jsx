import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import PostCard from "../components/PostCard";

function PostDetails() {
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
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

    getPost();
  }, [postId]);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div className="posts-container">
      <PostCard post={post} showDetailsLink={false} />
    </div>
  );
}

export default PostDetails;