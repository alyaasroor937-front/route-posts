import { useEffect, useState } from "react";
import api from "../api/axios";

function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getProfile() {
      try {
        const res = await api.get("/users/profile-data");
        setUser(res.data.data.user);
      } catch (err) {
        setError(err.response?.data?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    }

    getProfile();
  }, []);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div className="posts-container">
      <div className="post-card profile-card">
        <img className="profile-photo" src={user.photo} alt={user.name} />
        <h2>{user.name}</h2>
        <p>@{user.username}</p>
        <p>{user.email}</p>

        <div className="post-stats">
          <span>Followers: {user.followersCount}</span>
          <span>Following: {user.followingCount}</span>
        </div>
      </div>
    </div>
  );
}

export default Profile;