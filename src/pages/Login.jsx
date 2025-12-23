import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Login() {
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/login", {
        email: e.target.email.value,
        password: e.target.password.value,
      });

      // Save token and role
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      // Redirect immediately based on role
      if (res.data.role === "Admin") {
              alert("Admin login");
        navigate("/admin");

      } else {
        navigate("/dashboard", { replace: true });
      }
    } catch {
      alert("Invalid login");
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "100px" }}>
      <form onSubmit={submit} style={{ width: 300, display: "flex", flexDirection: "column", gap: "10px" }}>
        <h2>Login</h2>
        <input name="email" placeholder="Email" required />
        <input name="password" type="password" placeholder="Password" required />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
