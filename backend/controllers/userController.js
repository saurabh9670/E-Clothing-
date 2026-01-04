import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import validator from "validator";
import userModel from "../models/userModel.js";
import Product from "../models/productModel.js"
import Order from "../models/OrderModel.js";

// INFO: Function to create token
const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET);
};

// INFO: Route for user login
const loginUser = async (req, res) => {
  try {
    const { Email, Password } = req.body;

    const user = await userModel.findOne({ Email });

    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid email or password" });
    }
    
    const isPasswordCorrect = await bcrypt.compare(Password, user.Password);
console.log(isPasswordCorrect)
    if (isPasswordCorrect) {
      console.log(user)
      const token = createToken(user._id);
    return  res.cookie("token",token,{httpOnly: true,
    maxAge: 2 * 24 * 60 * 60 * 1000,}).status(200).json({ success: true, user });
    } else {
      res
        .status(400)
        .json({ success: false, message: "Invalid email or password" });
    }
  } catch (error) {
    console.log("Error while logging in user: ", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// INFO: Route for user registration
const registerUser = async (req, res) => {
  try {
    const { UserName, Email, Password } = req.body;
console.log(UserName,Email,Password)
    if(!UserName||!Email||!Password){
      return res.status(400).json({success:false,message:"Please fill all the details"});
    }

    const userExists = await userModel.findOne({ Email:Email });
    if (userExists) {
      return res
        .status(400)
        .json({ success: false, message: "User already exists" });
    }

    
    

    // INFO: Hashing user password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(Password, salt);

    // INFO: Create new user
    const newUser = new userModel({
      UserName,
      Email,
      Password: hashedPassword,
    });

    // INFO: Save user to database
    const user = await newUser.save();
    return res.status(200).json({success:true,message:"user register successfully",user});
    
  } catch (error) {
    console.log("Error while registering user: ", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// INFO: Route for admin login
const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD
    ) {
      const token = jwt.sign(email + password, process.env.JWT_SECRET);

      res.status(200).json({ success: true, token });
    } else {
      res
        .status(400)
        .json({ success: false, message: "Invalid email or password" });
    }
  } catch (error) {
    console.log("Error while logging in admin: ", error);
    res.status(500).json({ success: false, message: error.message });
  }
};


const LogoutUser = async(req,res)=>{
  try {
      res.clearCookie("user",{
        httpOnly : true,
      })
      res.status(200).json({success:true,message:"user logout successfully"});
  } catch (error) {
    console.log("somethign went wrong while logout the user ",error.message);
  }
}





const FetchProducts = async(req,res)=>{
  try {

        const products = await Product.find({});
        return res.status(200).json({success:true,message:"All products fetched successfully",products});
      
  } catch (error) {
    console.log("something went wrong while fetching the product",error.message);
    return res.status(500).json({success:false,message:"Internal server error"});
  }
} 


const FetchParticularProduct  = async(req,res)=>{
  try {
      const {id}=req.params;
      if(!id){
        return res.status(400).json({success:false,message:"Invalid User "});
      }
      console.log(id);
     const product =  await Product.findById(id);
     return res.status(200).json({success:true,message:"Product data fetched successfully",product});
  } catch (error) {
    console.log("something went wrong while fetching particular product",error.message);
    return res.status(500).json({success:false,message:"Internal server error"});
  }
}

const fetchCartData = async(req,res)=>{
  try {
    const {cartItems}=req.body;
    if(!cartItems){
      return res.status(400).json({success:true,message:"Their is no item in cart"});
    }
    console.log(cartItems)
    let result=[];
   for (let val in cartItems) {
  const data = await Product.findById(cartItems[val].itemId);
  result.push({ ...data.toObject(), quantity: 1 });
}

    return res.status(200).json({success:true,message:"Cart Item data fetched successfully",result});
  } catch (error) {
    console.log("something went wrong while fetching the user data",error.message);
    return res.status(500).json({success:false,message:"Internal server error"});
  }
}

const products= async(req,res)=>{
   try {
    const products = await Product.find({});
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({
      message: "Products fetch nahi ho paaye",
      error: error.message,
    });
  }
}




const Orders = async (req, res) => {
  try {
    const {firstName,lastName,email,street,city,state,zip,country,mobile,paymentMethod,currency,id,cartItems} = req.body;

   
   
    if (!firstName ||!lastName ||!email ||!street ||!city ||!state ||!zip ||!country ||!mobile||!id) {
      return res.status(400).json({
        success: false,
        message: "All delivery fields are required",
      });
    }

    if (paymentMethod && paymentMethod !== "COD") {
      return res.status(400).json({
        success: false,
        message: "Only Cash on Delivery is allowed",
      });
    }

   
    const order = new Order({
      firstName,
      lastName,
      email,
      street,
      city,
      state,
      zip,
      country,
      mobile,
      paymentMethod: "COD",
      currency: currency || "INR",
      status: "Pending",
    });

    for(let val in cartItems){
      order.Orders.push(cartItems[val].itemId);
    }

    await order.save();

    const user= await userModel.findById(id);
            console.log(user)
      user.Myorder.push(order._id);
      await user.save();

    return res.status(201).json({
      success: true,
      message: "Order placed successfully",
      orderId: order._id,
    });

  } catch (error) {
    console.error("Order Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
} 


const myOrders = async(req,res)=>{
  try {
    const {id}=req.params;
    if(!id){
      return res.status(400).json({success:false,message:"Invalid User"});
    }

       const user = await userModel.findById(id);
       if(!user){
        return res.status(400).json({success:false,message:"Invalid user"});
       }

       const userWithOrders = await userModel.findById(id)
            .populate({
       path: "Myorder",
    populate: {
      path: "Orders",
    },
  });
   const userOrder= userWithOrders.Myorder;
   let data=[];
   for(let val in userOrder){
    data=[...data,...userOrder[val].Orders];
   }
   console.log(data);
   return res.status(200).json({success:true,message:"Order details fetched successfully",data})
    
  } catch (error) {
    console.log("something went wrong while fetching my orders",error.message);
    return res.status(500).json({success:false,message:"Internal server error"});
  }
}



const Purchases = async(req,res)=>{
  try {
   
     const data=await Order.find({});
     return res.status(200).json({success:true,message:"All orders are fetched successfully",data});
  } catch (error) {
    console.log("something went wrong while fetching the perchaser details");
    return res.status(500).json({success:false,message:"Internal server Error"});
  }
}



const PurchasedProduct = async(req,res)=>{
  try {
    const {id}=req.params;
    if(!id){
      return res.status(400).json({success:false,message:"Invalid user details"});
    }
      const order = await Order.findById(id);
      if(!order){
        return res.status(400).json({success:false,message:"Invalid details"})
      }
       const orderdetails  = await Order.findById(id).populate('Orders');
const products = orderdetails.Orders;
       return res.status(200).json({success:true,message:"product details fetched successfully",products})

  } catch (error) {
    console.log("something went wrong while fetching the detail of purchase product",error);
    return res.status(500).json({success:false,message:"Internal server error"});
  }
}

export { loginUser, registerUser, loginAdmin , LogoutUser,FetchProducts ,FetchParticularProduct,fetchCartData,products ,Orders,myOrders,Purchases,PurchasedProduct};
