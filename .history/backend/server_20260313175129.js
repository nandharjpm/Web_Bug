import express from "express";
import cors from "cors";
import scanRoutes from "./src/routes/scanRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/scan/", scanRoutes);
app.listen(5000, ()=>{
    console.log("Server is Running");
    
})