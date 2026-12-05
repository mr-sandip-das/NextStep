import express from "express";
import cors from "cors";
import router from "./routes/auth_route.js";
const app=express();
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(cors());

app.use("/auth",router);


export default app;