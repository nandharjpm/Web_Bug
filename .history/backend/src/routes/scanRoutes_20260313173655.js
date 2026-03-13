import express from "express";
const router = express.Router();
import scanDomain from ""

const {scanDomain} = require("../controllers/scanController");

router.post("/scan", scanDomain);

export default router;