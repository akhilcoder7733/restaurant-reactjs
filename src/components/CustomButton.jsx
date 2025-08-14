// src/components/CustomButton.jsx
import { styled } from "@mui/system";
import { Button } from "@mui/material";

const CustomButton = styled(Button)(({ theme }) => ({
  borderRadius: "20px",
  textTransform: "none",
  fontWeight: 600,
  padding: theme.spacing(1.2, 3),
  fontSize: "0.95rem",
  transition: "all 0.3s ease",
  boxShadow: "0 3px 6px rgba(0, 0, 0, 0.1)",

  "&:hover": {
    transform: "translateY(-2px) scale(1.02)",
    boxShadow: "0 6px 12px rgba(0, 0, 0, 0.15)",
  },

  // md view
  [theme.breakpoints.down("md")]: {
    fontSize: "0.9rem",
    padding: theme.spacing(1, 2.5),
  },

  // sm view
  [theme.breakpoints.down("sm")]: {
    fontSize: "0.85rem",
    padding: theme.spacing(0.9, 2),
  },
}));

export default CustomButton;
