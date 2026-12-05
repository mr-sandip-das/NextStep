import { Teachers } from "../controllers/admin_controllers.js";

import { Router } from "express";

const admin_router=Router();


admin_router.get("/fetch-teacher",Teachers);

export default admin_router;