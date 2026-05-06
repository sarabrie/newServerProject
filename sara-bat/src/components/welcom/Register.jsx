import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signUp } from "../../api/api";

function Register({ onLogin }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    verifyPassword: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.verifyPassword) {
      alert("הסיסמאות לא תואמות");
      return;
    }

    try {
      const user = await signUp(formData.username, formData.password);
      if (!user) {
        alert("שגיאה בהרשמה");
        return;
      }
      localStorage.setItem("currentUser", JSON.stringify(user));
      onLogin({ username: user.username, id: user.id });
      navigate(`/users/${user.id}/home`);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="username"
        placeholder="username"
        value={formData.username}
        onChange={handleChange}
        required
      />

      <input
        type="password"
        name="password"
        placeholder="password"
        value={formData.password}
        onChange={handleChange}
        required
      />

      <input
        type="password"
        name="verifyPassword"
        placeholder="verify password"
        value={formData.verifyPassword}
        onChange={handleChange}
        required
      />

      <button type="submit">Register</button>
      <p>כבר רשומה? <Link to="/login">התחברי כאן</Link></p>
    </form>
  );
}

export default Register;
