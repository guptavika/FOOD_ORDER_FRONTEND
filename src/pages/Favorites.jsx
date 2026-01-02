import { Typography, Grid, Card, CardMedia, CardContent } from "@mui/material";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const favFromLocal = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(favFromLocal);
  }, []);

  if (favorites.length === 0)
    return (
      <div style={{ paddingTop: "64px", paddingInline: "20px" }}>
        <Navbar />
        <Typography variant="h4">❤️ Favorite Dishes</Typography>
        <p>No favorites yet.</p>
      </div>
    );

  return (
    <div style={{ paddingTop: "64px", paddingInline: "20px" }}>
      <Navbar />
      <Typography variant="h4">❤️ Favorite Dishes</Typography>

      <Grid container spacing={3} mt={2}>
        {favorites.map((meal) => (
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
                <Typography variant="body2">₹ {meal.price}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
}
