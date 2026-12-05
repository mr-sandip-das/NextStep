import User from "../models/user_models.js"
const Teachers=async (req,resp)=>{
try {
    const allData=await User.find({role:"teacher"});
    
    resp.status(200).json({
    success:true,
    message:"Data is find sucessfully",
    data:allData
});
} catch (error) {
    return resp.json({
      success:false,
      message:"Internel server error",
      message2:error.message
    });
}

}

export {
    Teachers
}