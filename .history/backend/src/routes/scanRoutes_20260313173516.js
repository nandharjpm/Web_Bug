const express = require("express");

const router = express.Router();

const {scanDomain} = require("../controllers/scanController");

router.post("/scan", scanDomain);
module.exports = router;