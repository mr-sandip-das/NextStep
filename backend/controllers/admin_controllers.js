import User from "../models/user_models.jsx"
const Teachers=async (req,resp)=>{
try {
    const allData=await User.find({role:"teacher"});
} catch (error) {
    return resp.json({
      success:false,
      message:"Internel server error",
      message2:error.message
    });
}
resp.ststus(200).json({
    success:true,
    message:"Data is find sucessfully",
    data:allData
});
}

export {
    Teachers
}