import express from "express";
import { allJobs, dashboardData, fetchUsers } from "../controller/admin.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";


const router = express.Router();

//dashboard data
router.get("/dashboard",
    authMiddleware.verifyToken,
    authMiddleware.authorizeRole("admin"),
    dashboardData);

router.get("/all-users",
    authMiddleware.verifyToken,
    authMiddleware.authorizeRole("admin"),
    fetchUsers);

//retrieve all jobs
router.get("/all-jobs", 
    authMiddleware.verifyToken,
    authMiddleware.authorizeRole("admin"),
    allJobs);

export default router;