import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";
import userRouter from "./routes/userRoute.js";
import productRouter from "./routes/productRoute.js";
import cookieParser from "cookie-parser";


const app = express();
const port = process.env.PORT || 4000;
connectCloudinary();

connectDB().then(()=>{
  app.listen(port,()=>{
    console.log("Server is listen at port ", port)
  })
})


app.use(express.json());
app.use(cors('*'));
app.use(cookieParser());

app.use("/api/user", userRouter);
app.use("/api/product", productRouter);

app.get("/", (req, res) => {
  res.send("API is running...");
});


