const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    status: "ok",
    service: "mini-crm-web",
    environment: process.env.NODE_ENV || "development"
  });
});

module.exports = router;
