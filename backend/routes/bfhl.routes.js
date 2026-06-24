const express = require("express");

const router = express.Router();

const {
  processHierarchy
} = require("../controllers/bfhl.controller");

router.post("/", processHierarchy);

module.exports = router;