const express = requier("express");
const cors = requier("cors");

const scanRoutes = requier("./src/routes/scanRoutes");
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", scanRoutes);
app.listen(5000, ()=>{
    console.log("Server is Running");
    
})