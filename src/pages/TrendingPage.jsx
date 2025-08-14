import React from "react";
import { Box, Typography, Button, Card, CardMedia, CardContent } from "@mui/material";
import { styled } from "@mui/system";
import burgerImg from "../assets/burger.png";
import pizzaImg from "../assets/pizza.png";
import sushiImg from "../assets/sushi.png";

// Container for the whole page
const TrendingContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(6, 8),
  background: theme.palette.mode === "light" ? "#fff" : "#121212",
  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(4, 4),
  },
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(3, 2),
  },
}));

// Header section (ad-style banner)
const HeroBanner = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: theme.spacing(6),
  background: `linear-gradient(to right, rgba(0,0,0,0.6), rgba(0,0,0,0.1)), url(${pizzaImg}) center/cover`,
  borderRadius: theme.shape.borderRadius * 2,
  color: "#fff",
  minHeight: "40vh",
  [theme.breakpoints.down("md")]: {
    flexDirection: "column",
    textAlign: "center",
    padding: theme.spacing(4),
  },
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(3),
  },
}));

// Grid for trending cards
const TrendingGrid = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: theme.spacing(4),
  marginTop: theme.spacing(6),
  [theme.breakpoints.down("md")]: {
    gridTemplateColumns: "repeat(2, 1fr)",
  },
  [theme.breakpoints.down("sm")]: {
    gridTemplateColumns: "1fr",
  },
}));

// Card style
const TrendingCard = styled(Card)(({ theme }) => ({
  borderRadius: theme.shape.borderRadius * 2,
  overflow: "hidden",
  boxShadow: theme.shadows[4],
  position: "relative", // for discount badge
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
  "&:hover": {
    transform: "translateY(-5px)",
    boxShadow: theme.shadows[8],
  },
}));

// Discount badge
const DiscountBadge = styled(Box)(({ theme }) => ({
  position: "absolute",
  top: 12,
  left: 12,
  backgroundColor: theme.palette.error.main,
  color: "#fff",
  fontSize: "0.85rem",
  fontWeight: "bold",
  padding: theme.spacing(0.5, 1.5),
  borderRadius: "12px",
  boxShadow: theme.shadows[3],
}));

export default function TrendingPage() {
  const trendingItems = [
    { title: "Juicy Burger", img: burgerImg, desc: "Crispy patty, melted cheese & fresh veggies.", discount: "20% OFF" },
    { title: "Cheesy Pizza", img: pizzaImg, desc: "Loaded with cheese, herbs & exotic toppings.", discount: "30% OFF" },
    { title: "Fresh Sushi", img: sushiImg, desc: "Delicate rolls with authentic Japanese taste.", discount: "15% OFF" },
  ];

  return (
    <TrendingContainer>
      {/* Hero Banner */}
      <HeroBanner>
        <Box>
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            Trending Now 🍽
          </Typography>
          <Typography variant="h6" paragraph>
            Discover the most loved dishes of the week, with hot deals just for you!
          </Typography>
          <Button variant="contained" color="secondary" size="large">
            Order Now
          </Button>
        </Box>
      </HeroBanner>

      {/* Trending Cards */}
      <TrendingGrid>
        {trendingItems.map((item, index) => (
          <TrendingCard key={index}>
            <DiscountBadge>{item.discount}</DiscountBadge>
            <CardMedia component="img" height="200" image={item.img} alt={item.title} />
            <CardContent>
              <Typography variant="h6" fontWeight="bold">
                {item.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {item.desc}
              </Typography>
            </CardContent>
          </TrendingCard>
        ))}
      </TrendingGrid>
    </TrendingContainer>
  );
}
