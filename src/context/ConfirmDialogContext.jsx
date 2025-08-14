// src/context/ConfirmDialogContext.jsx
import React, { createContext, useState, useCallback, useContext } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  useTheme,
} from "@mui/material";
import { styled } from "@mui/system";
import { motion, AnimatePresence } from "framer-motion";

const DialogTitleStyled = styled(DialogTitle)(({ theme }) => ({
  fontWeight: 600,
  color: theme.palette.mode === "dark" ? "#fff" : "#333",
  textAlign: "center",
  paddingBottom: theme.spacing(1),
}));

const DialogContentStyled = styled(DialogContent)(({ theme }) => ({
  textAlign: "center",
  padding: theme.spacing(2),
  fontSize: "1rem",
  color: theme.palette.text.secondary,
}));

const StyledButton = styled(Button)(({ theme }) => ({
  textTransform: "none",
  padding: "6px 18px",
  borderRadius: "8px",
  fontWeight: 500,
  transition: "all 0.25s ease",
  "&:hover": {
    transform: "scale(1.05)",
  },
}));

const DialogActionsStyled = styled(DialogActions)(({ theme }) => ({
  justifyContent: "center",
  gap: theme.spacing(2),
  paddingBottom: theme.spacing(2),
}));

// Animation variants for the dialog
const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const dialogVariants = {
  hidden: { opacity: 0, scale: 0.9, y: -20 },
  visible: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.9, y: 20 },
};

const ConfirmDialogContext = createContext();

export const ConfirmDialogProvider = ({ children }) => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [onConfirm, setOnConfirm] = useState(() => () => {});
  const theme = useTheme();

  const showDialog = useCallback((msg, confirmAction) => {
    setMessage(msg);
    setOnConfirm(() => confirmAction);
    setOpen(true);
  }, []);

  const handleClose = () => setOpen(false);
  const handleConfirm = () => {
    if (onConfirm) onConfirm();
    setOpen(false);
  };

  return (
    <ConfirmDialogContext.Provider value={{ showDialog }}>
      {children}

      <AnimatePresence>
        {open && (
          <Dialog
            open
            onClose={handleClose}
            PaperProps={{
              component: motion.div,
              variants: dialogVariants,
              initial:"hidden",
              animate:"visible",
              exit:"exit",
              transition: { duration: 0.3, ease: "easeInOut" },
              sx: {
                borderRadius: "16px",
                background:
                  theme.palette.mode === "dark" ? "#1e1e1e" : "#fff",
                boxShadow: 8,
              },
            }}
            BackdropProps={{
              component: motion.div,
              variants: backdropVariants,
              initial: "hidden",
              animate: "visible",
              exit: "hidden",
              transition: { duration: 0.25 },
              style: { backgroundColor: "rgba(0,0,0,0.4)" },
            }}
            maxWidth="xs"
            fullWidth
          >
            <DialogTitleStyled>Confirmation</DialogTitleStyled>
            <DialogContentStyled>
              <Typography>{message}</Typography>
            </DialogContentStyled>
            <DialogActionsStyled>
              <StyledButton
                variant="outlined"
                color="error"
                onClick={handleClose}
              >
                Cancel
              </StyledButton>
              <StyledButton
                variant="contained"
                color="primary"
                onClick={handleConfirm}
              >
                Sure
              </StyledButton>
            </DialogActionsStyled>
          </Dialog>
        )}
      </AnimatePresence>
    </ConfirmDialogContext.Provider>
  );
};

export const useConfirmDialog = () => useContext(ConfirmDialogContext);
