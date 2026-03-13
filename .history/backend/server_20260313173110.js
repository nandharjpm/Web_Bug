import express from "express";
import cors from "cors";
import scanRoutes from "./src/routes/scanRoutes";

const scanRoutes = require("./src/routes/scanRoutes");
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", scanRoutes);
app.listen(5000, ()=>{
    console.log("Server is Running");
    
})