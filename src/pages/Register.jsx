
// import api from "../api";
// import { TextField, Button, CircularProgress } from "@mui/material";
// import { useNavigate } from "react-router-dom";
// import Swal from "sweetalert2";
// import { useState } from "react";

// export default function Register() {
//   const navigate = useNavigate();
//   const [loading, setLoading] = useState(false);

//   const submit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       // 1️⃣ Register
//       await api.post("/auth/register", {
//         name: e.target.name.value,
//         email: e.target.email.value,
//         password: e.target.password.value,
//       });

//       // 2️⃣ Auto Login
//       const loginRes = await api.post("/auth/login", {
//         email: e.target.email.value,
//         password: e.target.password.value,
//       });

//       localStorage.setItem("token", loginRes.data.token);

//       Swal.fire({
//         icon: "success",
//         title: "Registered & Logged In",
//         timer: 1500,
//         showConfirmButton: false,
//       });

//       navigate("/dashboard"); // 👈 direct dashboard
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Register Failed",
//         text: "Please try again",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <form onSubmit={submit}>
//       <TextField name="name" label="Name" fullWidth margin="normal" required />
//       <TextField name="email" label="Email" fullWidth margin="normal" required />
//       <TextField
//         name="password"
//         label="Password"
//         type="password"
//         fullWidth
//         margin="normal"
//         required
//       />

//       <Button
//         type="submit"
//         variant="contained"
//         fullWidth
//         disabled={loading}
//       >
//         {loading ? <CircularProgress size={24} /> : "Register"}
//       </Button>
//     </form>
//   );
// }
import api from "../api";
import { TextField, Button, CircularProgress, Box, Grid, Paper, Container, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { useState } from "react";

// Import your local image
import backgroundImage from "../assets/OIP.webp";

export default function Register() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post("/auth/register", {
        name: e.target.name.value,
        email: e.target.email.value,
        password: e.target.password.value,
      });

      const loginRes = await api.post("/auth/login", {
        email: e.target.email.value,
        password: e.target.password.value,
      });

      localStorage.setItem("token", loginRes.data.token);

      Swal.fire({
        icon: "success",
        title: "Registered & Logged In",
        timer: 1500,
        showConfirmButton: false,
      });

      navigate("/dashboard");
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Register Failed",
        text: "Please try again",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Container maxWidth="lg" sx={{ ml: 0 }}> {/* Remove left margin */}
        <Grid container>
          {/* Form Grid - Left Aligned */}
          <Grid item xs={12} sm={10} md={6} lg={5}>
            <Paper
              elevation={6}
              sx={{
                p: 4,
                display: "flex",
                flexDirection: "column",
                borderRadius: 3,
                backgroundColor: "rgba(255, 255, 255, 0.95)",
                backdropFilter: "blur(10px)",
                width: "100%",
                maxWidth: 420, // Fixed width
                ml: { xs: 2, sm: 4, md: 6, lg: 8 }, // Left margin for all screens
                mr: "auto", // Push to left
              }}
            >
              <Typography 
                variant="h4" 
                align="center" 
                sx={{ mb: 3, fontWeight: 600, color: "primary.main" }}
              >
                Create Account
              </Typography>
              
              <form onSubmit={submit}>
                <TextField 
                  name="name" 
                  label="Full Name" 
                  fullWidth 
                  margin="normal" 
                  required 
                  size="medium"
                />
                <TextField 
                  name="email" 
                  label="Email Address" 
                  type="email"
                  fullWidth 
                  margin="normal" 
                  required 
                  size="medium"
                />
                <TextField
                  name="password"
                  label="Password"
                  type="password"
                  fullWidth
                  margin="normal"
                  required
                  size="medium"
                />

                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  disabled={loading}
                  sx={{ 
                    mt: 3, 
                    mb: 2,
                    py: 1.5,
                    fontSize: "1rem",
                    fontWeight: 600
                  }}
                >
                  {loading ? <CircularProgress size={24} /> : "Register Now"}
                </Button>
                
                <Typography 
                  align="center" 
                  sx={{ mt: 2, color: "text.secondary" }}
                >
                  Already have an account?{" "}
                  <Button 
                    color="primary" 
                    onClick={() => navigate("/login")}
                    sx={{ textTransform: "none", fontWeight: 600 }}
                  >
                    Login
                  </Button>
                </Typography>
              </form>
            </Paper>
          </Grid>
          
          {/* Empty Grid item to fill remaining space */}
          <Grid item xs={false} sm={2} md={6} lg={7} />
        </Grid>
      </Container>
    </Box>
  );
}