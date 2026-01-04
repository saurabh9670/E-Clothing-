import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(`${process.env.MONGODB_URI}`);
  } catch (error) {
    console.log("something went wrong while connecting to the database",error.message);
  }
};

export default connectDB;
