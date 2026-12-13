import API from "./api.js";

export const fetchStudent=async ()=>{
    return API.get("/admin/fetch-student");
}

export const deleteUser=async (id)=>{
    return API.delete(`/admin/delete-student/${id}`);
}

export const fetchCategories=async ()=>{
    return API.get("/admin/fetch-categories");
}

export const deleteCategories=async (id)=>{
    return API.delete(`/admin/delete-categorie/${id}`);
}

export const addCategories=async (data)=>{
    return API.post("/admin/add-categories",data);
}

