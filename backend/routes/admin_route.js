import {
    Teachers,
    pendingTeachers,
    addCategories,
    deleteCategorie,
    fetchCategories,
} from "../controllers/admin_controllers.js";

import { Router } from "express";

const admin_router = Router();


admin_router.get("/fetch-teacher", Teachers);
admin_router.get("/fetch-pending-teachers", pendingTeachers);
admin_router.post("/add-categories", addCategories);
admin_router.get("/fetch-categories", fetchCategories);
admin_router.delete("/delete-categorie/:CategorieId", deleteCategorie);

export default admin_router;