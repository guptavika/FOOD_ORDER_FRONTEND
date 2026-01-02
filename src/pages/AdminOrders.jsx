import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Grid,
  CardMedia,
  Box,
} from "@mui/material";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8000/api/admin/orders")
      .then(res => res.json())
      .then(data => {
        setOrders(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // 🔄 Loading state
  if (loading) {
    return <Typography>Loading orders...</Typography>;
  }

  // ❌ NO ORDERS STATE (THIS IS WHAT YOU WANT)
  if (orders.length === 0) {
    return (
      <Box mt={5} textAlign="center">
        <Typography variant="h4">📦 Orders</Typography>
        <Typography variant="h6" mt={2} color="text.secondary">
          No orders yet
        </Typography>
      </Box>
    );
  }

  // ✅ ORDERS AVAILABLE
  return (
    <>
      <Typography variant="h4" mb={2}>
        📦 Orders
      </Typography>

      {orders.map(order => (
        <Card key={order.id} sx={{ mt: 3 }}>
          <CardContent>
            <Typography variant="h6">
              Order #{order.id} | ₹{order.total_amount}
            </Typography>

            <Grid container spacing={2} mt={1}>
              {order.items?.map(item => (
                <Grid item xs={12} sm={6} md={4} key={item.id}>
                  <Card>
                    <CardMedia
                      component="img"
                      height="120"
                      image={`http://localhost:8000/uploads/${item.image}`}
                    />
                    <CardContent>
                      <Typography>{item.title}</Typography>
                      <Typography>
                        ₹{item.price} × {item.quantity}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card>
      ))}
    </>
  );
}
