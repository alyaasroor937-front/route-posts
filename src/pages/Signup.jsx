import { useState } from "react";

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

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log(formData);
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

      <button type="submit">Sign up</button>
    </form>
  );
}

export default Signup;