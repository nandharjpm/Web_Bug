import express from "express";
const router = express.Router();
import {scanDomain} from "../controllers";

router.post("/scan", scanDomain);

export default router;