import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    UserName: {
      type: String,
      required: true,
    },
    Email: {
      type: String,
      required: true,
    },
    Password: {
      type: String,
      required: true,
    },
    cartData: {
      type: Object,
      default: {},
    },
   Myorder: [
  {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Order",
  }
]
  },
  { minimize: false }
);

const userModel = mongoose.model("user", userSchema);

export default userModel;
