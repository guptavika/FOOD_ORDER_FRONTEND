import { useState } from "react";
import api from "../api";
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Button,
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

export default function MealList({ meals = [], reload, isAdmin }) {
  const [open, setOpen] = useState(false);
  const [currentMeal, setCurrentMeal] = useState(null);

  /* ================= CART ================= */
  const addToCart = (meal) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const exists = cart.find((item) => item.id === meal.id);
    if (exists) {
      alert("Already in cart");
      return;
    }

    cart.push(meal);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart 🛒");
  };

  /* ================= FAVORITE ================= */
  const addToFavorite = (meal) => {
    const favs = JSON.parse(localStorage.getItem("favorites")) || [];

    const exists = favs.find((item) => item.id === meal.id);
    if (exists) {
      alert("Already in favorites");
      return;
    }

    favs.push(meal);
    localStorage.setItem("favorites", JSON.stringify(favs));
    alert("Added to favorites ❤️");
  };

  /* ================= ADMIN ================= */
  const deleteMeal = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    await api.delete(`/meals/${id}`);
    reload();
  };

  const openEdit = (meal) => {
    setCurrentMeal({ ...meal, newImage: null });
    setOpen(true);
  };

  const updateMeal = async () => {
    const formData = new FormData();
    formData.append("title", currentMeal.title);
    formData.append("description", currentMeal.description);
    formData.append("type", currentMeal.type);
    formData.append("price", currentMeal.price);

    if (currentMeal.newImage) {
      formData.append("image", currentMeal.newImage);
    }

    await api.post(`/meals/${currentMeal.id}`, formData);
    setOpen(false);
    reload();
  };

  return (
    <>
      <Grid container spacing={3}>
        {meals.map((meal) => (
          <Grid item xs={12} sm={6} md={4} key={meal.id}>
            <Card>
              <CardMedia
                component="img"
                height="110"
                image={`http://localhost:8000/uploads/${meal.image}`}
              />

              <CardContent>
                <Typography variant="h6">{meal.title}</Typography>
                <Typography>{meal.description}</Typography>
                <Typography sx={{ fontWeight: "bold", mt: 1 }}>

                  ₹ {meal.price}
                </Typography>
  <Typography
  sx={{
    fontWeight: "bold",
    mt: 1,
    color:
      meal?.type === "veg"
        ? "green"
        : meal?.type === "nonveg"
        ? "red"
        : meal?.type === "egg"
        ? "orange"
        : "gray",
  }}
>
  {(meal?.type || "unknown").toUpperCase()}
</Typography>

              </CardContent>

              <CardActions>
                {/* ❤️ FAVORITE */}
                <IconButton onClick={() => addToFavorite(meal)}>
                  <FavoriteIcon color="error" />
                </IconButton>

                {/* 🛒 CART */}
                <IconButton onClick={() => addToCart(meal)}>
                  <ShoppingCartIcon color="primary" />
                </IconButton>

                {/* ✏️ EDIT */}
                {isAdmin && (
                  <IconButton onClick={() => openEdit(meal)}>
                    <EditIcon />
                  </IconButton>
                )}

                {/* 🗑 DELETE */}
                {isAdmin && (
                  <IconButton onClick={() => deleteMeal(meal.id)}>
                    <DeleteIcon />
                  </IconButton>
                )}
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* ============ EDIT MODAL ============ */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth>
        <DialogTitle>Edit Meal</DialogTitle>

        <DialogContent>
          <TextField
            fullWidth
            label="Title"
            margin="dense"
            value={currentMeal?.title || ""}
            onChange={(e) =>
              setCurrentMeal({ ...currentMeal, title: e.target.value })
            }
          />

          <TextField
            fullWidth
            label="Description"
            margin="dense"
            value={currentMeal?.description || ""}
            onChange={(e) =>
              setCurrentMeal({ ...currentMeal, description: e.target.value })
            }
          />

          <TextField
            select
            fullWidth
            label="Type"
            margin="dense"
            value={currentMeal?.type || "veg"}
            onChange={(e) =>
              setCurrentMeal({ ...currentMeal, type: e.target.value })
            }
          >
            <MenuItem value="veg">Veg</MenuItem>
            <MenuItem value="nonveg">Non-Veg</MenuItem>
            <MenuItem value="egg">Egg</MenuItem>
          </TextField>

          <TextField
            fullWidth
            label="Price"
            type="number"
            margin="dense"
            value={currentMeal?.price || ""}
            onChange={(e) =>
              setCurrentMeal({ ...currentMeal, price: e.target.value })
            }
          />

          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              setCurrentMeal({
                ...currentMeal,
                newImage: e.target.files[0],
              })
            }
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={updateMeal}>
            Update
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
