import { Typography, Grid, Card, CardMedia, CardContent } from "@mui/material";
import { useEffect, useState } from "react";
import api from "../api";
import Navbar from "../components/Navbar";

export default function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const cartFromLocal = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(cartFromLocal);

    api.get("/cart").then((res) => setCart(res.data));
  }, []);

  if (cart.length === 0)
    return (
      <div style={{ padding: 20 }}>
        <Typography variant="h4">🛒 My Cart</Typography>
        <p>No meals added yet.</p>
      </div>
    );

  return (
    <div style={{paddingTop: "64px" }}>
      <Navbar />
      <Typography variant="h4">🛒 My Cart</Typography>
      <Grid container spacing={3} mt={2}>
        {cart.map((meal) => (
          <Grid item xs={12} sm={6} md={4} key={meal.id}>
            <Card>
              <CardMedia
                component="img"
                height="180"
                image={`http://localhost:8000/uploads/${meal.image}`}
              />
              <CardContent>
                <Typography variant="h6">{meal.title}</Typography>
                <Typography variant="body2">{meal.description}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
}
