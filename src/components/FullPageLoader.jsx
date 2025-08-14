import React from "react";
import { useLoading } from "../context/LoadingContext";
import { Box } from "@mui/material";
import MoonLoader from "react-spinners/MoonLoader";

export default function FullPageLoader() {
  const { loading } = useLoading();

  if (!loading) return null;

  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "rgba(0, 0, 0, 0.9)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 2000,
      }}
    >
      <MoonLoader color="#2d9cdb" size={80} />
    </Box>
  );
}
