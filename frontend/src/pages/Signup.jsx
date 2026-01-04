import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios  from "axios";
import { toast } from "react-toastify";



const Signup = () => {
    const navigate= useNavigate();
    const [User,setUser]=useState({
        UserName:"",
        Email:"",
        Password:""
    })

    const handleChange = (e)=>{
         const { name, value } = e.target;
       
        setUser((prev) => ({
    ...prev,
    [name]: value,
  }));
    }
  const onSubmitHandler = async(e) => {
    e.preventDefault();
    if(!User.UserName||!User.Password||!User.Email){
        toast.error("Please fill all the details");
        return; 
    }
      try {
        const userdata=await axios.post("http://localhost:4000/api/user/Signup",User);
        console.log(userdata);
       // localStorage.setItem()
        toast.success("user Signup Successfully");
        navigate("/login")
      } catch (error) {
        console.log("something went wrong while signup user ",error.message);
        toast.error("Error ",error.message);
      }
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800"
    >
      <div className="inline-flex items-center gap-2 mt-10 mb-2">
        <p className="text-3xl prata-regular">Sign Up</p>
        <hr className="border-none h-[1.5px] w-8 bg-gray-800" />
      </div>

      <input
        type="text"
        className="w-full px-3 py-2 border border-gray-800"
        placeholder="John Doe"
        name="UserName"
        value={User.UserName}
        onChange={handleChange}
        required
      />

      <input
        type="email"
        className="w-full px-3 py-2 border border-gray-800"
        placeholder="hello@gmail.com"
        value={User.Email}
        name="Email"
        onChange={handleChange}
        required
      />

      <input
        type="password"
        className="w-full px-3 py-2 border border-gray-800"
        placeholder="Password"
        name="Password"
        value={User.Password}
        onChange={handleChange}
        required
      />

      <div className="flex justify-end w-full text-sm mt-[-8px]">
        <p className="cursor-pointer text-blue-600" onClick={()=>navigate("/login")}>
          Already have an account?
        </p>
      </div>

      <button className="px-8 py-2 mt-4 font-light text-white bg-black">
        Sign Up
      </button>
    </form>
  );
};

export default Signup;
