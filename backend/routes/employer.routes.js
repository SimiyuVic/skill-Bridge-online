import express from "express";
import {
    createEmployer,
    fetchJobsEmployer,
    editJob,
    postJob,
    deleteJob
} from "../controller/employer.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

//register employer
router.post("/register", createEmployer);

//post jobs
router.post("/post-jobs",
    authMiddleware.verifyToken,
    authMiddleware.authorizeRole("employer"),
    postJob);

//fetch jobs
router.get("/fetch-jobs",
    authMiddleware.verifyToken,
    authMiddleware.authorizeRole("employer"),
    fetchJobsEmployer);

//edit jobs
router.put("/edit-job/:id",
    authMiddleware.verifyToken,
    authMiddleware.authorizeRole("employer"),
    editJob);

//delete job
router.delete("/delete-job/:id",
    authMiddleware.verifyToken,
    authMiddleware.authorizeRole("emp   loyer"),
    deleteJob);


export default router;