import express from "express";
const router = express.Router();
import scanDomain from "../controllers/scanController"''

const {scanDomain} = require("../controllers/scanController");

router.post("/scan", scanDomain);

export default router;