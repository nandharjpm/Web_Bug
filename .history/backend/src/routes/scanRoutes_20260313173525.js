const express = require("express");
import express from "express";
const router = express.Router();

const {scanDomain} = require("../controllers/scanController");

router.post("/scan", scanDomain);
module.exports = router;