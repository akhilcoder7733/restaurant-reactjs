// src/pages/Menu.jsx
import React, { useEffect, useState } from "react";
import { styled } from "@mui/system";
import {
  Box,
  Tabs,
  Tab,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Pagination,
} from "@mui/material";
import fakeMenuData from "../data/fakeMenuData";

// Styled Components
const PageWrapper = styled(Box)(({ theme }) => ({
  padding: theme.spacing(4),
  [theme.breakpoints.down("md")]: { padding: theme.spacing(3) },
  [theme.breakpoints.down("sm")]: { padding: theme.spacing(2) },
}));

const MenuGrid = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: theme.spacing(3),
  marginTop: theme.spacing(3),
  [theme.breakpoints.down("lg")]: { gridTemplateColumns: "repeat(3, 1fr)" },
  [theme.breakpoints.down("md")]: { gridTemplateColumns: "repeat(2, 1fr)" },
  [theme.breakpoints.down("sm")]: { gridTemplateColumns: "1fr" },
}));

const FoodCard = styled(Card)(({ theme }) => ({
  borderRadius: "12px",
  overflow: "hidden",
  transition: "0.3s",
  "&:hover": {
    transform: "scale(1.03)",
    boxShadow: theme.shadows[4],
  },
}));

export default function Menu() {
  const [tabIndex, setTabIndex] = useState(0);
  const [page, setPage] = useState(1);
  const itemsPerPage = 8;

  const handleTabChange = (_, newValue) => {
    setTabIndex(newValue);
    setPage(1); // Reset pagination
  };

  const handlePageChange = (_, value) => {
    setPage(value);
  };

  const selectedCuisine = fakeMenuData[tabIndex];
  const paginatedItems = selectedCuisine.items.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  useEffect(() => {
    document.title = "Menu - Terminal Wizard";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <PageWrapper>
      <Typography variant="h4" gutterBottom>
        Our Menu
      </Typography>

      <Tabs
        value={tabIndex}
        onChange={handleTabChange}
        variant="scrollable"
        scrollButtons
        allowScrollButtonsMobile
        textColor="primary"
        indicatorColor="primary"
      >
        {fakeMenuData.map((c) => (
          <Tab key={c.cuisine} label={c.cuisine} />
        ))}
      </Tabs>

      <MenuGrid>
        {paginatedItems.map((item) => (
          <FoodCard key={item.id}>
            <CardMedia
              component="img"
              height="160"
              image={item.image}
              alt={item.name}
            />
            <CardContent>
              <Typography variant="h6">{item.name}</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                {item.description}
              </Typography>
              <Typography variant="subtitle1" color="primary">
                {item.price}
              </Typography>
            </CardContent>
          </FoodCard>
        ))}
      </MenuGrid>

      <Box display="flex" justifyContent="center" mt={4}>
        <Pagination
          count={Math.ceil(selectedCuisine.items.length / itemsPerPage)}
          page={page}
          onChange={handlePageChange}
          color="primary"
        />
      </Box>
    </PageWrapper>
  );
}
