import { login, register } from "../controllers/auth_controllers.js";
import { Router } from "express";
const auth_router=Router();

auth_router.post("/register",register);
auth_router.post("/login",login);

export default auth_router;