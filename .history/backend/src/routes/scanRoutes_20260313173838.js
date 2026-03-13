import express from "express";
const router = express.Router();
import {scanDomain} from "../";

router.post("/scan", scanDomain);

export default router;