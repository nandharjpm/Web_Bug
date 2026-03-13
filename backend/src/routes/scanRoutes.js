import express from "express";
const router = express.Router();
import scanDomain from "../controllers/scanController.js";

router.post("/scan", scanDomain);

export default router;