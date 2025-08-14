import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Typography,
  Button,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Rating,
  Chip,
  FormControlLabel,
  Checkbox,
  Slider,
  Pagination,
} from "@mui/material";
import { styled } from "@mui/system";
import { faker } from "@faker-js/faker";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { useConfirmDialog } from "../context/ConfirmDialogContext";

// ----- Styled Components -----
const PageContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(4),
  padding: theme.spacing(4),
  minHeight: "100vh",
  [theme.breakpoints.down("md")]: {
    flexDirection: "column",
    padding: theme.spacing(2),
  },
}));

const Sidebar = styled(Box)(({ theme }) => ({
  flex: "0 0 220px",
  backgroundImage:
    "linear-gradient(282deg,rgba(42, 123, 155, 1) 0%, rgba(211, 106, 169, 1) 63%, rgba(83, 157, 237, 1) 91%)",
  borderRadius: "12px",
  padding: theme.spacing(2),
  boxShadow: theme.shadows[3],
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(3),

  // Medium → full width but still vertical
  [theme.breakpoints.down("md")]: {
    flex: "1 1 auto",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },

  // Small → compact row style
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(1),
    gap: theme.spacing(1),
    borderRadius: "8px",
  },
}));

const ProductsGrid = styled(Box)(({ theme }) => ({
  flex: 1,
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
  gap: theme.spacing(3),
  [theme.breakpoints.down("sm")]: {
    gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
    gap: theme.spacing(2),
  },
}));

const ProductCard = styled(Box)(({ theme }) => ({
  borderRadius: "16px",
  background: theme.palette.mode === "dark" ? "#1e1e1e" : "#fff",
  boxShadow: theme.shadows[4],
  overflow: "hidden",
  display: "flex",
  flexDirection: "column",
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
  "&:hover": {
    boxShadow: `0 8px 20px ${theme.palette.primary.main}40`,
  },
}));

const ProductImage = styled("img")(({ theme }) => ({
  width: "100%",
  height: "100%",
  objectFit: "cover",
  transition: "transform 0.4s ease",
  [theme.breakpoints.up("sm")]: {
    "&:hover": { transform: "scale(1.08)" },
  },
}));

const ImageWrapper = styled(Box)(({ theme }) => ({
  position: "relative",
  width: "100%",
  height: 200,
  overflow: "hidden",
  [theme.breakpoints.down("md")]: { height: 180 },
  [theme.breakpoints.down("sm")]: { height: 150 },
}));

const Badge = styled(Chip)(({ theme }) => ({
  position: "absolute",
  top: 10,
  left: 10,
  background: theme.palette.error.main,
  color: "#fff",
  fontWeight: 600,
}));

const CardContent = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(1),
  flexGrow: 1,
}));

const Price = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  fontSize: "1.2rem",
  color: theme.palette.primary.main,
}));

const AddToCartButton = styled(Button)(({ theme }) => ({
  marginTop: "auto",
  textTransform: "none",
  borderRadius: "8px",
  fontWeight: 600,
  padding: theme.spacing(1.2),
}));

// ----- Generate Fake Data -----
const generateProducts = (count = 16) => {
  return Array.from({ length: count }).map((_, index) => ({
    id: faker.string.uuid(),
    name: faker.commerce.productName(),
    brand: faker.company.name(),
    category: faker.helpers.arrayElement([
      "Sneakers",
      "Boots",
      "Sandals",
      "Loafers",
      "Sports Shoes",
    ]),
    price: faker.commerce.price({ min: 30, max: 300, dec: 0 }),
    image: `https://picsum.photos/seed/shoes${index}/400/300`,
    description: faker.commerce.productDescription(),
    rating: faker.number.float({ min: 3, max: 5, precision: 0.1 }),
    inStock: faker.datatype.boolean(),
    onSale: faker.datatype.boolean(),
  }));
};

export default function ProductsPage() {
  const [categoryFilter, setCategoryFilter] = useState("");
  const [priceRange, setPriceRange] = useState([0, 300]);
  const [brandFilter, setBrandFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8; // Customize page size

  const products = useMemo(() => generateProducts(32), []); // more products
  const { cartItems, addToCart, removeFromCart } = useCart();
  const { showToast } = useToast();
  const { showDialog } = useConfirmDialog();

  const brands = [...new Set(products.map((p) => p.brand))];
  const isInCart = (id) => cartItems.some((item) => item.id === id);
  const categories = [...new Set(products.map((p) => p.category))];

  const filteredProducts = products.filter((p) => {
    const matchesCategory = categoryFilter
      ? p.category === categoryFilter
      : true;
    const matchesBrand = brandFilter ? p.brand === brandFilter : true;
    const matchesPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
    const matchesRating = ratingFilter ? p.rating >= ratingFilter : true;
    const matchesStock = inStockOnly ? p.inStock : true;
    return (
      matchesCategory &&
      matchesBrand &&
      matchesPrice &&
      matchesRating &&
      matchesStock
    );
  });

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  );

  useEffect(() => {
    document.title = "Products - Terminal Wizard";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <PageContainer>
      {/* Sidebar Filters */}
      <Sidebar>
        {/* Category */}
        <FormControl fullWidth size="small">
          <InputLabel>Category</InputLabel>
          <Select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <MenuItem value="">All</MenuItem>
            {categories.map((cat) => (
              <MenuItem key={cat} value={cat}>
                {cat}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Brand */}
        <FormControl fullWidth size="small">
          <InputLabel>Brand</InputLabel>
          <Select
            value={brandFilter}
            onChange={(e) => setBrandFilter(e.target.value)}
          >
            <MenuItem value="">All</MenuItem>
            {brands.map((brand) => (
              <MenuItem key={brand} value={brand}>
                {brand}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Price Range */}
        <Box>
          <Typography variant="body2" fontWeight={600}>
            Price Range
          </Typography>
          <Slider
            value={priceRange}
            onChange={(_, newValue) => setPriceRange(newValue)}
            valueLabelDisplay="auto"
            min={0}
            max={300}
            sx={{ mt: 1 }}
          />
        </Box>

        {/* Rating */}
        <Box>
          <Typography variant="body2" fontWeight={600}>
            Minimum Rating
          </Typography>
          <Rating
            value={ratingFilter}
            onChange={(_, newValue) => setRatingFilter(newValue)}
            precision={0.5}
          />
        </Box>

        {/* In Stock Only */}
        <FormControlLabel
          control={
            <Checkbox
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
            />
          }
          label="In Stock Only"
        />
      </Sidebar>

      <Box flex={1} display="flex" flexDirection="column" gap={3}>
  {/* Product Grid */}
  <ProductsGrid>
    {paginatedProducts.map((product) => (
      <ProductCard key={product.id}>
        <ImageWrapper>
          <ProductImage src={product.image} alt={product.name} />
          {product.onSale && <Badge label="Sale" size="small" />}
        </ImageWrapper>
        <CardContent>
          <Typography variant="h6" fontWeight={600} noWrap>
            {product.name}
          </Typography>
          <Typography variant="body2" color="text.secondary" noWrap>
            {product.brand}
          </Typography>
          <Rating
            value={product.rating}
            precision={0.1}
            readOnly
            size="small"
          />
          <Price>${product.price}</Price>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {product.description}
          </Typography>
          <Chip
            label={product.inStock ? "In Stock" : "Out of Stock"}
            color={product.inStock ? "success" : "error"}
            size="small"
          />
          <AddToCartButton
            variant="contained"
            color={isInCart(product.id) ? "error" : "primary"}
            disabled={!product.inStock}
            onClick={() => {
              if (!product.inStock) return;
              if (isInCart(product.id)) {
                showDialog("Remove this product from cart?", () => {
                  removeFromCart(product.id);
                  showToast("Removed from cart", "error");
                });
              } else {
                addToCart(product);
                showToast("Added to cart", "success");
              }
            }}
            fullWidth
          >
            {!product.inStock
              ? "Unavailable"
              : isInCart(product.id)
              ? "Remove from Cart"
              : "Add to Cart"}
          </AddToCartButton>
        </CardContent>
      </ProductCard>
    ))}
  </ProductsGrid>

  {/* Pagination Controls */}
  {totalPages > 1 && (
    <Box display="flex" justifyContent="center" mt={4}>
      <Pagination
        count={totalPages}
        page={currentPage}
        onChange={(_, page) => setCurrentPage(page)}
        color="primary"
      />
    </Box>
  )}
</Box>

    </PageContainer>
  );
}
