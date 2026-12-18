import { useEffect, useState } from "react";
import api from "../api/axios";
import PostCard from "../components/PostCard";
import AddPost from "../components/AddPost";

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function getPosts() {
    try {
      const res = await api.get("/posts");
      setPosts(res.data.data.posts);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getPosts();
  }, []);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div className="posts-container">
      <AddPost onPostCreated={getPosts} />
      {posts.map((post) => (
        <PostCard key={post._id} post={post} onChanged={getPosts} />
      ))}
    </div>
  );
}

export default Home;