// src/components/Footer.jsx
import React from "react";
import { styled } from "@mui/system";
import { Box, Typography, TextField, Button, Link } from "@mui/material";
import { useForm } from "react-hook-form";
import { useToast } from "../context/ToastContext";

const FooterWrapper = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  padding: theme.spacing(6, 4),
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(4, 2),
  },
}));

const NewsletterBox = styled(Box)(({ theme }) => ({
  backgroundColor: "#0F4B46",
  color: "#fff",
  borderRadius: "16px",
  padding: theme.spacing(4),
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "wrap",
  gap: theme.spacing(3),
  [theme.breakpoints.down("sm")]: {
    flexDirection: "column",
    textAlign: "center",
  },
}));

const NewsletterText = styled(Box)({
  maxWidth: "400px",
});

const EmailBox = styled("form")(({ theme }) => ({
  display: "flex",
  backgroundColor: "#09413C",
  borderRadius: "30px",
  overflow: "hidden",
  [theme.breakpoints.down("sm")]: {
    width: "100%",
  },
}));

const EmailInput = styled(TextField)({
  "& .MuiInputBase-root": {
    color: "#fff",
    border: "none",
    paddingLeft: "8px",
  },
  "& .MuiOutlinedInput-notchedOutline": {
    border: "none",
  },
});

const SubscribeButton = styled(Button)({
  borderRadius: "0 30px 30px 0",
  backgroundColor: "#A5FF8C",
  color: "#000",
  fontWeight: 600,
  "&:hover": {
    backgroundColor: "#90e37a",
  },
});

const FooterLinks = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  flexWrap: "wrap",
  marginTop: theme.spacing(5),
  [theme.breakpoints.down("sm")]: {
    flexDirection: "column",
    gap: theme.spacing(3),
    alignItems: "center", // center on small screens
    textAlign: "center",
  },
}));

const LinkColumn = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(1),
}));

const StyledLink = styled(Link)(({ theme }) => ({
  color: theme.palette.text.secondary,
  textDecoration: "none",
  position: "relative",
  fontWeight: 500,
  "&:after": {
    content: '""',
    position: "absolute",
    width: "0%",
    height: "2px",
    bottom: -2,
    left: 0,
    backgroundColor: theme.palette.primary.main,
    transition: "width 0.3s ease",
  },
  "&:hover": {
    color: theme.palette.primary.main,
  },
  "&:hover:after": {
    width: "100%",
  },
}));

export default function Footer() {
  const { showToast } = useToast();

  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    showToast(`Subscribed with ${data.email}`, "success");
    reset();
  };

  const onError = () => {
    showToast("Please enter a valid email.", "error");
  };

  return (
    <FooterWrapper>
      {/* Newsletter */}
      <NewsletterBox>
        <NewsletterText>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Subscribe our newsletter
          </Typography>
          <Typography variant="body2" sx={{ mt: 1 }}>
            Subscribe to our newsletter and be the first to receive insights, updates, and expert tips.
          </Typography>
        </NewsletterText>

        <Box>
          <EmailBox onSubmit={handleSubmit(onSubmit, onError)}>
            <EmailInput
              placeholder="Enter your email"
              variant="outlined"
              size="small"
              fullWidth
              {...register("email", {
                required: true,
                pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              })}
              error={!!errors.email}
              helperText={errors.email ? "Invalid email" : ""}
            />
            <SubscribeButton type="submit" variant="contained">
              Subscribe
            </SubscribeButton>
          </EmailBox>
          <Typography variant="caption" sx={{ mt: 1, display: "block" }}>
            By subscribing you agree to our <StyledLink href="#">Privacy Policy</StyledLink>
          </Typography>
        </Box>
      </NewsletterBox>

      {/* Footer Links */}
      <FooterLinks>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            payable
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Make your complicated finance more simple
          </Typography>
        </Box>

        <LinkColumn>
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            Features
          </Typography>
          <StyledLink>Payment</StyledLink>
          <StyledLink>Card</StyledLink>
          <StyledLink>Pricing</StyledLink>
        </LinkColumn>

        <LinkColumn>
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            Support
          </Typography>
          <StyledLink>Help</StyledLink>
          <StyledLink>FAQ</StyledLink>
          <StyledLink>Contact</StyledLink>
        </LinkColumn>

        <LinkColumn>
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            Legal
          </Typography>
          <StyledLink>Privacy Policy</StyledLink>
          <StyledLink>Terms of Services</StyledLink>
          <StyledLink>Cookies</StyledLink>
        </LinkColumn>
      </FooterLinks>
    </FooterWrapper>
  );
}
