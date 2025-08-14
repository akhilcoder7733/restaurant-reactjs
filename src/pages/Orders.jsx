// src/pages/Orders.jsx
import React, { useEffect, useMemo } from "react";
import { styled } from "@mui/system";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import { faker } from "@faker-js/faker";

// ---------------- Styled Components ----------------

const Container = styled(Box)(({ theme }) => ({
  // backgroundColor: theme.palette.background.default,
  minHeight: "100vh",
  padding: theme.spacing(10, 8),
  paddingTop: `calc(${theme.spacing(6)} + 64px)`, 
  display: "flex",
  flexDirection: "column",
  gap: "20px",
  transition: "background-color 0.3s ease",
  [theme.breakpoints.down("md")]: {
    padding: "15px",
  },
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(8, 4),
    paddingTop: `calc(${theme.spacing(6)} + 64px)`, 
  },
}));

const Title = styled(Typography)(({ theme }) => ({
  fontWeight: "bold",
  color: theme.palette.text.primary,
  [theme.breakpoints.down("sm")]: {
    fontSize: "1.2rem",
  },
}));

const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  borderRadius: "12px",
  boxShadow: theme.shadows[3],
  overflowX: "auto",
  transition: "background-color 0.3s ease",
}));

const StyledTable = styled(Table)(({ theme }) => ({
  minWidth: 650,
  [theme.breakpoints.down("sm")]: {
    minWidth: "100%",
    fontSize: "0.85rem",
  },
}));

const StyledTableHead = styled(TableHead)(({ theme }) => ({
  backgroundColor:
    theme.palette.mode === "light"
      ? theme.palette.grey[200]
      : theme.palette.grey[800],
  "& th": {
    fontWeight: "bold",
    color: theme.palette.text.primary,
    [theme.breakpoints.down("sm")]: {
      fontSize: "0.8rem",
    },
  },
}));

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  color: theme.palette.text.primary,
  [theme.breakpoints.down("sm")]: {
    padding: "6px",
  },
}));

const StatusBadge = styled(Box)(({ theme, status }) => ({
  padding: "4px 10px",
  borderRadius: "8px",
  color: "#fff",
  fontSize: "0.85rem",
  fontWeight: 500,
  backgroundColor:
    status === "Delivered"
      ? theme.palette.success.main
      : status === "Shipped"
      ? theme.palette.info.main
      : status === "Processing"
      ? theme.palette.warning.main
      : theme.palette.error.main,
  [theme.breakpoints.down("sm")]: {
    fontSize: "0.7rem",
    padding: "2px 6px",
  },
}));

// ---------------- Main Component ----------------

export default function Orders() {
  // Fake orders data
  const orders = useMemo(() => {
    return Array.from({ length: 12 }).map(() => ({
      id: faker.string.alphanumeric(8).toUpperCase(),
      customer: faker.person.fullName(),
      date: faker.date.recent({ days: 30 }).toLocaleDateString(),
      total: faker.commerce.price({ min: 20, max: 500, dec: 2, symbol: "$" }),
      status: faker.helpers.arrayElement([
        "Delivered",
        "Shipped",
        "Processing",
        "Cancelled",
      ]),
    }));
  }, []);

  useEffect(() => {
    document.title = "Orders - Terminal Wizard";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <Container>
      <Title variant="h5">Orders</Title>

      <StyledTableContainer component={Paper}>
        <StyledTable>
          <StyledTableHead>
            <TableRow>
              <StyledTableCell>Order ID</StyledTableCell>
              <StyledTableCell>Customer</StyledTableCell>
              <StyledTableCell>Date</StyledTableCell>
              <StyledTableCell>Total</StyledTableCell>
              <StyledTableCell>Status</StyledTableCell>
            </TableRow>
          </StyledTableHead>
          <TableBody>
            {orders.map((order, index) => (
              <TableRow key={index}>
                <StyledTableCell>{order.id}</StyledTableCell>
                <StyledTableCell>{order.customer}</StyledTableCell>
                <StyledTableCell>{order.date}</StyledTableCell>
                <StyledTableCell>{order.total}</StyledTableCell>
                <StyledTableCell>
                  <StatusBadge status={order.status}>
                    {order.status}
                  </StatusBadge>
                </StyledTableCell>
              </TableRow>
            ))}
          </TableBody>
        </StyledTable>
      </StyledTableContainer>
    </Container>
  );
}
