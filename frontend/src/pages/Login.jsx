import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios  from "axios";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();
  const [User,setUser]=useState({
    Email:"",
    Password:"",
  })
  const handleChange= (e)=>{
    const {name,value}=e.target;
    setUser((prev)=>({...prev,[name]:value}))
  }
  const onSubmitHandler = async(e) => {
    e.preventDefault();
  try {
     const userdata=await axios.post("http://localhost:4000/api/user/login",User);
     console.log("userData",userdata.data);
    localStorage.setItem("User",JSON.stringify(userdata.data.user))
    localStorage.setItem("islogout","false");
    toast.success("User Login Successfully");
    navigate("/");
  } catch (error) {
    console.log("something went wrong while login user ",error.message);
    toast.error("Error"+ error.message);
  }

  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800"
    >
      <div className="inline-flex items-center gap-2 mt-10 mb-2">
        <p className="text-3xl prata-regular">Login</p>
        <hr className="border-none h-[1.5px] w-8 bg-gray-800" />
      </div>

      <input
        type="email"
        className="w-full px-3 py-2 border border-gray-800"
        placeholder="hello@gmail.com"
        value={User.Email}
        onChange={handleChange}
        name="Email"
        required
      />

      <input
        type="password"
        className="w-full px-3 py-2 border border-gray-800"
        placeholder="Password"
        value={User.Password}
        onChange={handleChange}
        name="Password"
        required
      />

      <div className="flex justify-between w-full text-sm mt-[-8px]">
        <p className="cursor-pointer">Forgot your password?</p>
        <p className="cursor-pointer text-blue-600" onClick={()=>navigate("/signup")}>
          Create a new account
        </p>
      </div>

      <button className="px-8 py-2 mt-4 font-light text-white bg-black">
        Sign In
      </button>
    </form>
  );
};

export default Login;

