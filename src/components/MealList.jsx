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
  TextField,
  DialogActions,
  Button,
  MenuItem,
  Box,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useState } from "react";

export default function MealList({ meals = [], reload }) {
  const [open, setOpen] = useState(false);
  const [currentMeal, setCurrentMeal] = useState(null);

  // ❌ DELETE
  const deleteMeal = async (id) => {
    await api.delete(`/meals/${id}`);
    reload();
  };

  // ✏️ EDIT
  const openEdit = (meal) => {
    setCurrentMeal({
      id: meal.id,
      title: meal.title || "",
      description: meal.description || "",
      type: meal.type || "veg",
      image: meal.image,
      newImage: null,
    });
    setOpen(true);
  };

  const updateMeal = async () => {
    const formData = new FormData();
    formData.append("title", currentMeal.title);
    formData.append("description", currentMeal.description);
    formData.append("type", currentMeal.type || "veg");

    if (currentMeal.newImage instanceof File) {
      formData.append("image", currentMeal.newImage);
    }

    await api.post(`/meals/${currentMeal.id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    setOpen(false);
    reload();
  };

  // ❤️ FAVORITE
  const addToFavorites = async (meal) => {
    try {
      await api.post("/favorites", { meal_id: meal.id });

      // localStorage for instant UI
      const fav = JSON.parse(localStorage.getItem("favorites")) || [];
      if (!fav.find((m) => m.id === meal.id)) {
        fav.push(meal);
        localStorage.setItem("favorites", JSON.stringify(fav));
      }

      alert("Added to favorites!");
    } catch (err) {
      console.error(err);
      alert("Failed to add to favorites.");
    }
  };

  // 🛒 CART
  const addToCart = async (meal) => {
    try {
      await api.post("/cart", { meal_id: meal.id });

      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      cart.push(meal);
      localStorage.setItem("cart", JSON.stringify(cart));

      alert("Added to cart!");
    } catch (err) {
      console.error(err);
      alert("Failed to add to cart.");
    }
  };

  if (!meals || meals.length === 0)
    return <Typography>No meals found</Typography>;

  return (
    <>
      <Grid container spacing={3}>
        {meals.map((meal) => {
          const type = meal.type || "veg";

          return (
            <Grid item xs={12} sm={6} md={4} key={meal.id}>
              <Card sx={{ height: "100%" }}>
                <CardMedia
                  component="img"
                  height="180"
                  image={`http://localhost:8000/uploads/${meal.image}`}
                />

                <CardContent>
                  <Box mb={1}>
                    <span
                      style={{
                        padding: "4px 8px",
                        borderRadius: 6,
                        background:
                          type === "veg"
                            ? "#4caf50"
                            : type === "nonveg"
                            ? "#f44336"
                            : "#ff9800",
                        color: "#fff",
                        fontSize: 12,
                        fontWeight: "bold",
                      }}
                    >
                      {type.toUpperCase()}
                    </span>
                  </Box>

                  <Typography variant="h6">{meal.title}</Typography>
                  <Typography variant="body2">{meal.description}</Typography>
                </CardContent>

                <CardActions sx={{ justifyContent: "space-between" }}>
                  <IconButton onClick={() => addToFavorites(meal)}>
                    <FavoriteIcon color="error" />
                  </IconButton>

                  <IconButton onClick={() => addToCart(meal)}>
                    <ShoppingCartIcon color="primary" />
                  </IconButton>

                  <IconButton color="primary" onClick={() => openEdit(meal)}>
                    <EditIcon />
                  </IconButton>

                  <IconButton color="error" onClick={() => deleteMeal(meal.id)}>
                    <DeleteIcon />
                  </IconButton>
                </CardActions>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {/* ✏️ EDIT MODAL */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth>
        <DialogTitle>Edit Meal</DialogTitle>

        <DialogContent>
          <TextField
            fullWidth
            margin="dense"
            label="Title"
            value={currentMeal?.title || ""}
            onChange={(e) =>
              setCurrentMeal({ ...currentMeal, title: e.target.value })
            }
          />

          <TextField
            fullWidth
            margin="dense"
            label="Description"
            value={currentMeal?.description || ""}
            onChange={(e) =>
              setCurrentMeal({ ...currentMeal, description: e.target.value })
            }
          />

          <TextField
            select
            fullWidth
            margin="dense"
            label="Type"
            value={currentMeal?.type || "veg"}
            onChange={(e) =>
              setCurrentMeal({ ...currentMeal, type: e.target.value })
            }
          >
            <MenuItem value="veg">Veg</MenuItem>
            <MenuItem value="nonveg">Non-Veg</MenuItem>
            <MenuItem value="egg">Egg</MenuItem>
          </TextField>

          <input
            type="file"
            accept="image/*"
            style={{ marginTop: 10 }}
            onChange={(e) => {
              const file = e.target.files[0];
              if (file) setCurrentMeal((prev) => ({ ...prev, newImage: file }));
            }}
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
