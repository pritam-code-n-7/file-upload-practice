import express from "express";
import cors from "cors";
import { connectDb } from "./config/db.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";
import UserRoutes from "./routes/user.route.js"
import FileUploadRoutes from "./routes/file.route.js"
import dotenv from "dotenv";
dotenv.config();


// express instance
const app = express();

// database connection
connectDb();

//middleware
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({extended: true}))

// routes
app.use('/api/v1', UserRoutes);
app.use('/api/v1', UserRoutes);
app.use('/api/v1', FileUploadRoutes)


// error middleware for routes
app.use(errorMiddleware)

// running server
const PORT = 6002
app.listen(PORT || 6000, ()=>console.log(`server running on http://localhost:${PORT}`));