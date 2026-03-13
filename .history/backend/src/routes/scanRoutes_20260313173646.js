import express from "express";
const router = express.Router();


const {scanDomain} = require("../controllers/scanController");

router.post("/scan", scanDomain);

export default router;