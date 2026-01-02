import {
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button,
  Box,
  IconButton,
} from "@mui/material";
import { Add, Remove } from "@mui/icons-material";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

export default function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const c = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(c.map(i => ({ ...i, quantity: i.quantity || 1 })));
  }, []);

  const totalAmount = cart.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0
  );

  const updateQty = (id, type) => {
    const updated = cart.map(item =>
      item.id === id
        ? {
            ...item,
            quantity:
              type === "add"
                ? item.quantity + 1
                : Math.max(1, item.quantity - 1),
          }
        : item
    );
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const payNow = () => {
    const options = {
      key: "RAZORPAY_KEY_ID", // 🔥 apna key
      amount: totalAmount * 100,
      currency: "INR",
      name: "Food App",
      description: "Order Payment",
      handler: async function (response) {
        // PAYMENT SUCCESS
        await fetch("http://localhost:8000/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            total_amount: totalAmount,
            payment_id: response.razorpay_payment_id,
            items: cart,
          }),
        });

        alert("Payment successful! Order placed.");
        localStorage.removeItem("cart");
        setCart([]);
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div style={{ paddingTop: 64, paddingInline: 20 }}>
      <Navbar />
      <Typography variant="h4">🛒 My Cart</Typography>

      <Grid container spacing={3} mt={2}>
        {cart.map(meal => (
          <Grid item xs={12} sm={6} md={4} key={meal.id}>
            <Card>
              <CardMedia
                component="img"
                height="160"
                image={`http://localhost:8000/uploads/${meal.image}`}
              />
              <CardContent>
                <Typography>{meal.title}</Typography>
                <Typography>₹ {meal.price}</Typography>

                <Box display="flex" alignItems="center">
                  <IconButton onClick={() => updateQty(meal.id, "sub")}>
                    <Remove />
                  </IconButton>
                  <Typography>{meal.quantity}</Typography>
                  <IconButton onClick={() => updateQty(meal.id, "add")}>
                    <Add />
                  </IconButton>
                </Box>

                <Typography>
                  Total: ₹ {meal.price * meal.quantity}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box mt={4} display="flex" justifyContent="space-between">
        <Typography variant="h6">
          Grand Total: ₹ {totalAmount}
        </Typography>
        <Button variant="contained" color="success" onClick={payNow}>
          Proceed to Pay
        </Button>
      </Box>
    </div>
  );
}
