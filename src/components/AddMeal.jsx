import { useState } from "react";
import api from "../api";
import {
  Button,
  TextField,
  Box,
  Typography,
  Paper,
  MenuItem,
  InputAdornment,
} from "@mui/material";

export default function AddMeal({ reload }) {
  const [preview, setPreview] = useState(null);

  const submit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("title", e.target.title.value);
    formData.append("description", e.target.description.value);
    formData.append("type", e.target.type.value);
    formData.append("price", e.target.price.value); // ✅ price added

    const fileInput = e.target.image;
    if (fileInput && fileInput.files.length > 0) {
      formData.append("image", fileInput.files[0]);
    }

    try {
      await api.post("/meals", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      reload();
      setPreview(null);
      e.target.reset();
    } catch (err) {
      console.error(err.response?.data || err);
      alert("Meal add failed");
    }
  };

  return (
    <Paper
      elevation={4}
      sx={{
        backgroundColor: "#fce46a",
        p: 2,
        borderRadius: 3,
        mb: 2,
      }}
    >
      <Typography variant="h6" textAlign="center" mb={2}>
        ➕ Add New Meal
      </Typography>

      <Box
        component="form"
        onSubmit={submit}
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        <TextField name="title" label="Meal Name" required />

        <TextField name="description" label="Description" required />

        {/* 💰 PRICE */}
        <TextField
          name="price"
          label="Price"
          type="number"
          required
          sx={{ width: 120 }}
          inputProps={{ min: 1 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">₹</InputAdornment>
            ),
          }}
        />

        {/* 🥗 TYPE */}
        <TextField
          select
          name="type"
          label="Type"
          required
          sx={{ minWidth: 120 }}
        >
          <MenuItem value="veg">🥬 Veg</MenuItem>
          <MenuItem value="nonveg">🍗 Non-Veg</MenuItem>
          <MenuItem value="egg">🥚 Egg</MenuItem>
        </TextField>

        {/* 📷 IMAGE */}
        <Button variant="outlined" component="label">
          Image
          <input
            type="file"
            name="image"
            hidden
            accept="image/*"
            onChange={(e) =>
              setPreview(
                e.target.files[0]
                  ? URL.createObjectURL(e.target.files[0])
                  : null
              )
            }
          />
        </Button>

        {preview && (
          <img
            src={preview}
            alt="preview"
            width="50"
            style={{ borderRadius: 6 }}
          />
        )}

        <Button type="submit" variant="contained">
          Add
        </Button>
      </Box>
    </Paper>
  );
}
