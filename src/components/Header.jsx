import { AppBar, Toolbar, Typography } from "@mui/material";

export default function Header() {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography>Meals Dashboard</Typography>
      </Toolbar>
    </AppBar>
  );
}
