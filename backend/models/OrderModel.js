import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    firstName: {
      type:String,
      require:true
    },
    lastName: {
      type:String,
      require:true
    },
    email: {
      type:String,
      require:true
    },
    street: {
      type:String,
      require:true
    },
    city: {
      type:String,
      require:true
    },
    state: {
      type:String,
      require:true
    },
    zip: {
      type:String,
      require:true
    },
    country: {
      type:String,
      require:true
    },
    mobile:{
      type:String,
      require:true
    },

    Orders:[{
      type:mongoose.Schema.Types.ObjectId,
      ref:"product"
    }],

    paymentMethod: {
      type: String,
      default: "COD",
    },

    currency: {
      type:String,
      require:true
    },
    status: {
      type: String,
      default: "Pending",
    },
  },
  { timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);
export default Order;
