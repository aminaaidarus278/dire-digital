// ============================================
//  Dire Digital - Server Setup
// ============================================

const express = require("express");
const path = require("path");

const app = express();

// IMPORT ROUTES
const mainRoutes = require("./backend/routes/mainRoutes");

// ============================================
//  MIDDLEWARE
// ============================================

// Parse form data
app.use(express.urlencoded({ extended: true }));

// Static files (public)
app.use(express.static(path.join(__dirname, "frontend/public")));

// EJS Setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "frontend/views"));


// ============================================
//  USE ROUTES
// ============================================

app.use("/", mainRoutes);


// ============================================
//  404 PAGE
// ============================================

app.use((req, res) => {
  res.status(404).render("404", { title: "Page Not Found" });
});


// ============================================
//  START SERVER
// ============================================

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);

