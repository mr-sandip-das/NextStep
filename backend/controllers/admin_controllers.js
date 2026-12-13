import User from "../models/user_models.js";
import Categories_models from "../models/categories_models.js";

// fetch All student

const AllStudent = async (req, resp) => {
    try {
        const allData = await User.find({ role: "student" });
        resp.status(200).json({
            success: true,
            message: "Data find Successfully",
            data: allData
        });
    } catch (error) {
        return resp.json({
            success: false,
            message: "Internel server error",
            message2: error.message
        });
    }
}

// Delete Student

const deleteStudent = async (req, resp) => {
    try {
        const { StudentId } = req.params;

        const existStudent = await User.findById(StudentId);
        if (!existStudent) {
            return resp.json({
                success: false,
                message: "Student Not Found"
            });
        }

        // after add this student buy any course

        const deleteStu = await User.findByIdAndDelete(StudentId);
        return resp.status(200).json({
            success: true,
            message: "Student Delete Successfully",
            deleteStudent: deleteStu
        });
    } catch (error) {
        return resp.json({
            success: false,
            message: "Internel Server Error",
            message2: error.message
        });
    }

}


// fetch All Teachers 
const Teachers = async (req, resp) => {
    try {
        const allData = await User.find({ role: "teacher" });

        resp.status(200).json({
            success: true,
            message: "Data is find sucessfully",
            data: allData
        });
    } catch (error) {
        return resp.json({
            success: false,
            message: "Internel server error",
            message2: error.message
        });
    }
}


// fetch panding Teachers
const pendingTeachers = async (req, resp) => {
    try {
        const allData = await User.find({ status: "pending" });

        resp.status(200).json({
            success: true,
            message: "Data is find sucessfully",
            data: allData
        });
    } catch (error) {
        return resp.json({
            success: false,
            message: "Internel server error",
            message2: error.message
        });
    }
}

// delete Techars 
export const deleteTeachers=async (req,resp)=>{
    try {
        const {TeacherId}=req.params;
        const existTeachers=await User.findById(TeacherId);
        if(!existTeachers){
            return resp.json({
                success:false,
                message:"Teacher not Found"
            });
        }

        const deleteTea=await User.findByIdAndDelete(TeacherId).select("-password");
        resp.status(200).json({
            success:true,
            message:"Delete successfully",
            DeleteTeachers:deleteTea
        })

    } catch (error) {
        return resp.json({
            success: false,
            message: "Internel Server Error",
            message2: error.message
        });
    }
}

// add Categories
const addCategories = async (req, resp) => {
    try {
        const { name, description , status } = req.body;
        if (!name || !description || !status) {
            
            return resp.json({
                success: false,
                message: "Required all filed"
            });
        }

        const existCategories = await Categories_models.findOne({ name: name });
        if (existCategories) {
            return resp.json({
                success: false,
                message: "Categories already Exist"
            });
        }

        const newCat = await Categories_models.create({
            name,
            description,
            status
        });

        resp.status(201).json({
            success: true,
            message: "Categories create successfully",
            data:{
                description:newCat.description,
                name:newCat.name,
                status:newCat.status
            } 

        });

    } catch (error) {
        return resp.json({
            success: false,
            message: "Internel Server error",
            message2: error.message
        });
    }
}

// fetch Categories
const fetchCategories = async (req, resp) => {
    try {
        const allData = await Categories_models.find();

        resp.status(200).json({
            success: true,
            message: "Data is find sucessfully",
            data: allData
        });
    } catch (error) {
        return resp.json({
            success: false,
            message: "Internel server error",
            message2: error.message
        });
    }
}

// Delete Categories

const deleteCategorie = async (req, resp) => {
    try {
        const { CategorieId } = req.params;

        const existCategorie = await Categories_models.findById(CategorieId);
        if (!existCategorie) {
            return resp.json({
                success: false,
                message: "Categories Not Found"
            });
        }

        // after add this catagory used any course

        const deleteCat = await Categories_models.findByIdAndDelete(CategorieId);
        return resp.status(200).json({
            success: true,
            message: "Categorie Delete Successfully",
            deleteCategorie: deleteCat
        });
    } catch (error) {
        return resp.json({
            success: false,
            message: "Internel Server Error",
            message2: error.message
        });
    }

}


export {
    Teachers,
    pendingTeachers,
    addCategories,
    fetchCategories,
    deleteCategorie,
    AllStudent,
    deleteStudent
}