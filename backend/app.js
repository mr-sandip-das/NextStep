import express from "express";
import cors from "cors";
import auth_router from "./routes/auth_route.js";
import admin_router from "./routes/admin_route.js";
const app=express();
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use("/auth",auth_router);
app.use("/admin",admin_router);


export default app;