import User from "../models/user_models.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
const register=async (req,resp)=>{
try {
    const {name,role,email,password,phone}=req.body;
    if(!name || !role || !email || !password || !phone){
      return resp.json({
          success:false,
          message:"Require all Field"
      });
    }
     
    const existUser=await User.findOne({email:email.toLowerCase()});
    if(existUser){
      return resp.json({
          success:false,
          message:"Already exist Email Login now"
      })
    }
  
    const hashPass=await bcrypt.hash(password,10);
    var newData;
    if (role=="teacher") {
      newData=await User.create({
        name,
        email:email.toLowerCase(),
        password:hashPass,
        role,
        phone,
        status:"pending"
      })
    }
    else{
      newData=await User.create({
        name,
        email:email.toLowerCase(),
        password:hashPass,
        role,
        phone
      })
    }
  
    resp.status(201).json({
      success:true,
      message:"Registration Process successfully Done",
      data:{
        Name:newData.name,
        Email:newData.email,
        Role:newData.role
      }
    });
} catch (error) {
  resp.json({
    success:false,
    message:error.message
  });
  
}

}

const login=async (req,resp)=>{
  try {
    const {email,password}=req.body;
    if(!email || !password ){
      return resp.json({
          success:false,
          message:"Require all Field"
      });
    }

    const existUser=await User.findOne({email:email.toLowerCase()});
    if(!existUser){
      return resp.json({
          success:false,
          message:"Email not exist Register now"
      })
    }

    const varifyPass=await bcrypt.compare(password,existUser.password);

    if(!varifyPass){
      return resp.json({
          success:false,
          message:"Incrrect Password Try Again"
      });
    }
    
    const jwt_token=jwt.sign(
      {userId:existUser._id,
       userName:existUser.name,
       userEmail:existUser.email,
       userRole:existUser.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn:"7h"
      }
    )

    resp.cookie("jwt_token",jwt_token,{
      httpOnly:true,
      secure:false,
      sameSite:"lax",
      mxaAge:7 * 24 * 60 * 60 * 1000,
      path:"/"
    });

    resp.status(200).json({
      success:true,
      message:"Login Successfully",
      data:existUser
      
    })
   
  } catch (error){
    return resp.json({
      success:false,
      message:"Login Faild try again leter",
      message2:error.message
    })
  }
}

export {
    register,
    login
}