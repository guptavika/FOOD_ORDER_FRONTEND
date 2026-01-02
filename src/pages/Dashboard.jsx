import { useEffect, useState } from "react";
import AddMeal from "../components/AddMeal";
import MealList from "../components/MealList";
import { Button, ButtonGroup } from "@mui/material";
import Navbar from "../components/Navbar";
import AdminOrders from "./AdminOrders";

export default function Dashboard() {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const user = JSON.parse(localStorage.getItem("user")); 
  const isAdmin = user?.role === "Admin";

  const loadMeals = async () => {
    try {
      const res = await fetch("http://localhost:8000/meals");
      const data = await res.json();
      setMeals(data);
    } catch (err) {
      console.error("Error loading meals", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMeals();
  }, []);

  const filteredMeals =
    filter === "all"
      ? meals
      : meals.filter((meal) => meal.type === filter);

  if (loading) return <p>Loading meals...</p>;

  return (
    <div style={{ paddingTop: "64px", paddingInline: "20px" }}>
      <Navbar />

      {isAdmin && <AddMeal reload={loadMeals} />}
   

    {isAdmin && (
      <div style={{ marginTop: "40px" }}>
        <AdminOrders />
      </div>
    )}
     
      <ButtonGroup sx={{ my: 3 }}>
        <Button
          variant={filter === "all" ? "contained" : "outlined"}
          onClick={() => setFilter("all")}
        >
          All
        </Button>
        <Button
          variant={filter === "veg" ? "contained" : "outlined"}
          onClick={() => setFilter("veg")}
        >
          🥬 Veg
        </Button>
        <Button
          variant={filter === "nonveg" ? "contained" : "outlined"}
          onClick={() => setFilter("nonveg")}
        >
          🍗 Non-Veg
        </Button>
        <Button
          variant={filter === "egg" ? "contained" : "outlined"}
          onClick={() => setFilter("egg")}
        >
          🥚 Egg
        </Button>
      </ButtonGroup>

      {/* Meal List */}
      <MealList
        meals={filteredMeals}
        reload={loadMeals}
        isAdmin={isAdmin}
      />
    </div>
  );
}
