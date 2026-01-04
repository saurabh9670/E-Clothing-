import express from "express";
import {
  loginUser,
  registerUser,
  loginAdmin,
  LogoutUser,
  FetchProducts,
  FetchParticularProduct,
  fetchCartData,
  products,
  Orders,
  myOrders,
  Purchases,
  PurchasedProduct
} from "../controllers/userController.js";

const userRouter = express.Router();

userRouter.post("/Signup", registerUser);
userRouter.post("/login", loginUser);
userRouter.post("/admin", loginAdmin);
userRouter.get("/logout",LogoutUser);
userRouter.get("/FetchProducts",FetchProducts);
userRouter.get("/FetchParticularProduct/:id",FetchParticularProduct);
userRouter.post("/fetchCartData",fetchCartData);
userRouter.get("/products",products);
userRouter.post("/orders",Orders);
userRouter.get("/myOrders/:id",myOrders);
userRouter.get("/Purchases",Purchases);
userRouter.get("/purchased-products/:id",PurchasedProduct);

export default userRouter;
