import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    dateOfBirth: "",
    gender: "male",
    password: "",
    rePassword: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await api.post("/users/signup", formData);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Signup</h1>

      <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} />
      <input name="username" placeholder="Username" value={formData.username} onChange={handleChange} />
      <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} />
      <input name="dateOfBirth" type="date" value={formData.dateOfBirth} onChange={handleChange} />

      <select name="gender" value={formData.gender} onChange={handleChange}>
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>

      <input name="password" type="password" placeholder="Password" value={formData.password} onChange={handleChange} />
      <input name="rePassword" type="password" placeholder="Confirm Password" value={formData.rePassword} onChange={handleChange} />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button type="submit" disabled={loading}>
        {loading ? "Loading..." : "Sign up"}
      </button>
    </form>
  );
}

export default Signup;