import express from "express";
import { createEmployer, employerJobs, postJob } from "../controller/employer.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

//register employer
router.post("/register", createEmployer);

//post jobs
router.post("/post-jobs", 
    authMiddleware.verifyToken,
    authMiddleware.authorizeRole("employer"),
    postJob);

//display jobs per employer
router.get("/employer-jobs", 
    authMiddleware.verifyToken,
    authMiddleware.authorizeRole("employer"),
    employerJobs);

export default router;