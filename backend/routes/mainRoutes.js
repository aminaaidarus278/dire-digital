// routes/mainRoutes.js
const express = require("express");
const router = express.Router();

// Home page
router.get("/", (req, res) => {
  res.render("home", { 
    page: "home",
    title: "Dire Digital — IT Solutions"
  });
});

// Services page
router.get("/services", (req, res) => {
  res.render("services", { 
    page: "services",
    title: "Our Services — Dire Digital"
  });
});

// About page
router.get("/about", (req, res) => {
  res.render("about", { 
    page: "about",
    title: "About Us — Dire Digital"
  });
});

// Contact page
router.get("/contact", (req, res) => {
  res.render("contact", { 
    page: "contact",
    title: "Contact Us — Dire Digital"
  });
});

module.exports = router;