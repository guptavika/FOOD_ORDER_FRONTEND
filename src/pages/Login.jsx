import api from "../api";
import {
  TextField,
  Button,
  CircularProgress,
  Box,
  Paper,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { useEffect, useState } from "react";

export default function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // ✅ AUTO REDIRECT
  useEffect(() => {
  try {
    const user = JSON.parse(localStorage.getItem("user"));
    const token = localStorage.getItem("token");

    if (user && token) {
      if (user.role === "Admin") {
        navigate("/admin", { replace: true });
      } else {
        navigate("/dashboard", { replace: true });
      }
    }
  } catch {
    localStorage.clear();
  }
}, []); // ✅ include navigate



  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/auth/login", {
        email: e.target.email.value,
        password: e.target.password.value,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      api.defaults.headers.common["Authorization"] =
        "Bearer " + res.data.token;

      Swal.fire({
        icon: "success",
        title: "Login Successful",
        timer: 1200,
        showConfirmButton: false,
      });

      res.data.user.role === "Admin"
        ? navigate("/admin", { replace: true })
        : navigate("/dashboard", { replace: true });
    } catch {
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: "Invalid email or password",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Paper sx={{ p: 4, width: 350 }}>
        <Typography variant="h5" align="center" mb={2}>
          Login
        </Typography>

        <form onSubmit={submit}>
          <TextField name="email" label="Email" fullWidth required margin="normal" />
          <TextField name="password" label="Password" type="password" fullWidth required margin="normal" />

          <Button type="submit" variant="contained" fullWidth disabled={loading}>
            {loading ? <CircularProgress size={24} /> : "Login"}
          </Button>
        </form>
      </Paper>
    </Box>
  );
}
 