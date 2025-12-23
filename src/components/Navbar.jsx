import { AppBar, Toolbar, Button } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <AppBar position="fixed">
      <Toolbar sx={{ gap: 2 }}>
        <Button color="inherit" component={Link} to="/dashboard">
          Dashboard
        </Button>
        <Button color="inherit" component={Link} to="/favorites">
          ❤️ Favorites
        </Button>
        <Button color="inherit" component={Link} to="/cart">
          🛒 Cart
        </Button>

        <Button color="inherit" onClick={logout} sx={{ marginLeft: "auto" }}>
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  );
}
