const express = require("express");
const cors = require("cors");
const errorHandler = require("./middleware/errorHandler");
const authRoutes =require("./routes/authRoutes");
const categoryRoutes =require("./routes/categoryRoutes");
const userRoutes =require("./routes/userRoutes");
const medicineRoutes =require("./routes/medicineRoutes");
const supplierRoutes =require("./routes/supplierRoutes");
const purchaseRoutes =require("./routes/purchaseRoutes");
const saleRoutes =require("./routes/saleRoutes");
const expiryRoutes =
require("./routes/expiryRoutes");
const stockAdjustmentRoutes =
require("./routes/stockAdjustmentRoutes");
const dashboardRoutes =
require("./routes/dashboardRoutes");
const app = express();

app.use(cors());

app.use(express.json());
const {verifyToken}=require("./middleware/authMiddleware");


app.get("/api/profile",verifyToken,(req,res)=>{


res.json({

success:true,

message:"Protected route",

user:req.user

});


});



app.use("/api/purchases",purchaseRoutes);

app.use("/api/auth",authRoutes);
app.use("/api/users",userRoutes);
app.use("/api/categories",categoryRoutes);
app.use("/api/medicines",medicineRoutes);
app.use("/api/suppliers",supplierRoutes);



app.use("/api/dashboard",dashboardRoutes);


app.use("/api/sales",saleRoutes);





app.use(
"/api/expiry",
expiryRoutes
);
app.use(
"/api/stock-adjustments",
stockAdjustmentRoutes
);
app.use(errorHandler);
module.exports = app;