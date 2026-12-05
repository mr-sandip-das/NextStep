import app from "./app.js";
import { config } from "dotenv";
import connectDB from "./config/database.js";
config();
const port = process.env.SERVER_PORT;
app.listen(port, () => {
    connectDB();
    console.log(`Server is start! by ${port} Port`);
});