import API from "./api.js";

export const registerUser=async (data)=>{
    return API.post("/auth/register",data);
}

export const loginUser=async (data)=>{
    return API.post("/auth/login",data);
}

