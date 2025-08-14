// src/context/ToastContext.jsx
import React, { createContext, useContext } from "react";
import { toast, ToastContainer, Slide } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useTheme } from "@mui/material/styles";

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const theme = useTheme(); // get current MUI theme

  const showToast = (message, type = "info") => {
    const bgColors = {
      success: theme.palette.success.main,
      error: theme.palette.error.main,
      warning: theme.palette.warning.main,
      info: theme.palette.info.main,
    };

    const textColors = {
      light: "#fff",
      dark: "#000",
    };

    const currentBg = bgColors[type] || theme.palette.primary.main;
    const currentText = theme.palette.mode === "light" ? textColors.light : textColors.light;

    toast(message, {
      type,
      position: "bottom-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      transition: Slide,
      style: {
        background: currentBg,
        color: currentText,
        borderRadius: "12px",
        padding: "12px 16px",
        fontFamily: theme.typography.fontFamily,
        fontWeight: 500,
        boxShadow: theme.shadows[3],
      },
    });
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <ToastContainer
        newestOnTop
        closeButton={false}
        limit={3}
        pauseOnFocusLoss
      />
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);
