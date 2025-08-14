import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Avatar,
  Divider,
  Paper,
  Button,
  IconButton,
  CircularProgress,
} from "@mui/material";
import { styled } from "@mui/system";
import { useForm } from "react-hook-form";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { useNavigate } from "react-router-dom";
import StyledTextField from "../components/StyledTextField";
import { Add, Remove } from "@mui/icons-material";
import { useLoading } from "../context/LoadingContext";
import { motion } from "framer-motion";

// ===== Motion Variants =====
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

// ===== Styled Components =====
const PageWrapper = styled(Box)(({ theme }) => ({
  padding: theme.spacing(4),
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(4),
}));

const OrderCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: "16px",
  boxShadow:
    theme.palette.mode === "light"
      ? "0 6px 20px rgba(0,0,0,0.08)"
      : "0 6px 20px rgba(0,0,0,0.4)",
  backgroundColor: theme.palette.background.paper,
}));

const StyledButton = styled(Button)(({ theme }) => ({
  borderRadius: 12,
  padding: "12px",
  fontWeight: 700,
  fontSize: "1rem",
  textTransform: "none",
  background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
  boxShadow: "0 4px 14px rgba(0,0,0,0.15)",
  "&:hover": {
    background: `linear-gradient(135deg, ${theme.palette.primary.dark}, ${theme.palette.primary.main})`,
  },
}));

export default function CheckoutPage() {
  const { cartItems, updateQty, clearCart } = useCart();
  const { showToast } = useToast();
  const { loading, setLoading } = useLoading();
  const navigate = useNavigate();

  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm();

  useEffect(() => {
    document.title = "Checkout - Terminal Wizard";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const total = subtotal - discount;

  const coupons = { FOODIE10: 0.1, YUMMY50: 0.5, SAVE20: 0.2 };

  const onSubmit = (data) => {
    showToast("Order placed successfully!", "success");
    clearCart();
    navigate("/order-confirmation");
  };

  if (cartItems.length === 0) {
    return (
      <PageWrapper>
        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <Typography variant="h5" align="center">Your cart is empty</Typography>
        </motion.div>
        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <StyledButton onClick={() => navigate("/home")}>Continue Shopping</StyledButton>
        </motion.div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper as={motion.div} initial="hidden" animate="visible" variants={stagger}>
      <motion.div variants={fadeUp}>
        <Typography variant="h4" fontWeight={700}>Checkout</Typography>
      </motion.div>

      {/* Cart Summary */}
      <OrderCard as={motion.div} variants={fadeUp}>
        <motion.div variants={fadeUp}>
          <Typography variant="h6" gutterBottom>Order Summary</Typography>
        </motion.div>

        {cartItems.map((item) => (
          <motion.div key={item.id} variants={fadeUp}>
            <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
              <Box display="flex" alignItems="center" gap={2}>
                <Avatar src={item.image} variant="rounded" />
                <Box>
                  <Typography fontWeight={600}>{item.name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    ${item.price} × {item.qty}
                  </Typography>
                  <Box display="flex" alignItems="center" mt={1}>
                    <IconButton size="small" onClick={() => updateQty(item.id, item.qty - 1)} disabled={item.qty <= 1}>
                      <Remove fontSize="small" />
                    </IconButton>
                    <Typography mx={1}>{item.qty}</Typography>
                    <IconButton size="small" onClick={() => updateQty(item.id, item.qty + 1)}>
                      <Add fontSize="small" />
                    </IconButton>
                  </Box>
                </Box>
              </Box>
              <Typography fontWeight={600}>${(item.price * item.qty).toFixed(2)}</Typography>
            </Box>
          </motion.div>
        ))}

        <Divider sx={{ my: 2 }} />

        {/* Coupon Section */}
        <motion.div variants={fadeUp}>
          <Typography variant="h6" gutterBottom>Available Coupons</Typography>
        </motion.div>

        <motion.div variants={fadeUp}>
          <Box display="flex" flexDirection="column" gap={1}>
            {Object.keys(coupons).map((code) => {
              const isApplied = couponApplied && couponCode.toUpperCase() === code;
              return (
                <motion.div key={code} variants={fadeUp}>
                  <Paper sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    p: 2,
                    borderRadius: 3,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                    background: isApplied ? "rgba(5, 231, 99, 0.51)" : "transparent",
                  }}>
                    <Box>
                      <Typography fontWeight={600}>{code}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        Save {(coupons[code] * 100).toFixed(0)}%
                      </Typography>
                    </Box>
                    <Button
                      variant={isApplied ? "outlined" : "contained"}
                      color={isApplied ? "error" : "primary"}
                      disabled={loading || (couponApplied && !isApplied)}
                      onClick={() => {
                        setLoading(true);
                        setTimeout(() => {
                          if (isApplied) {
                            setCouponApplied(false);
                            setDiscount(0);
                            setCouponCode("");
                            showToast("Coupon removed", "info");
                          } else {
                            setCouponCode(code);
                            const discountValue = subtotal * coupons[code];
                            setDiscount(discountValue);
                            setCouponApplied(true);
                            showToast(`Coupon applied! You saved $${discountValue.toFixed(2)}`, "success");
                          }
                          setLoading(false);
                        }, 1000);
                      }}
                      startIcon={loading && (isApplied || (!couponApplied && code === couponCode)) ? <CircularProgress size={18} /> : null}
                    >
                      {isApplied ? "Cancel" : "Apply"}
                    </Button>
                  </Paper>
                </motion.div>
              );
            })}
          </Box>
        </motion.div>

        <Divider sx={{ my: 2 }} />

        {/* Price Details */}
        <motion.div variants={fadeUp}>
          <Box display="flex" flexDirection="column" gap={1} mt={2}>
            <Box display="flex" justifyContent="space-between">
              <Typography variant="body1" fontWeight={500}>Subtotal</Typography>
              <Typography variant="body1">${subtotal.toFixed(2)}</Typography>
            </Box>

            {discount > 0 && (
              <Box display="flex" justifyContent="space-between" color="success.main">
                <Typography variant="body1" fontWeight={500}>You Saved</Typography>
                <Typography variant="body1">- ${discount.toFixed(2)}</Typography>
              </Box>
            )}

            <Divider sx={{ my: 1 }} />

            <Box display="flex" justifyContent="space-between">
              <Typography variant="h6" fontWeight={700}>Total</Typography>
              <Typography variant="h6" fontWeight={700} color="primary">${total.toFixed(2)}</Typography>
            </Box>
          </Box>
        </motion.div>
      </OrderCard>

      {/* Checkout Form */}
      <OrderCard as={motion.form} variants={stagger} onSubmit={handleSubmit(onSubmit)}>
        <motion.div variants={fadeUp}>
          <Typography variant="h6" gutterBottom>Shipping Details</Typography>
        </motion.div>

        {["fullName", "address", "city", "postalCode", "phone"].map((field, index) => {
          const labelMap = {
            fullName: "Full Name",
            address: "Address",
            city: "City",
            postalCode: "Postal Code",
            phone: "Phone Number",
          };
          const patternMap = {
            postalCode: /^[0-9]{5,6}$/,
            phone: /^[0-9]{10}$/,
          };
          const messageMap = {
            postalCode: "Invalid postal code",
            phone: "Invalid phone number",
          };

          return (
            <motion.div key={field} variants={fadeUp}>
              <StyledTextField
                label={labelMap[field]}
                fullWidth
                margin="normal"
                {...register(field, {
                  required: `${labelMap[field]} is required`,
                  pattern: patternMap[field] ? { value: patternMap[field], message: messageMap[field] } : undefined,
                })}
                error={!!errors[field]}
                helperText={errors[field]?.message}
              />
            </motion.div>
          );
        })}

        <motion.div variants={fadeUp}>
          <StyledButton type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
            Confirm & Place Order
          </StyledButton>
        </motion.div>
      </OrderCard>
    </PageWrapper>
  );
}
