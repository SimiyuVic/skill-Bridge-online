import Job from "../models/job.model.js";
import User from "../models/user.model.js";

//dashboard data
export const dashboardData = async (req, res) => {
    try {

        const { user } = req;

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "You have to ber Logged in"
            })
        }
        //fetch job seekers count
        const jobSeeker = await User.countDocuments({ role: "jobseeker" });
        if (!jobSeeker) {
            return res.status(404).json({
                success: false,
                message: "No job seekers found"
            });;
        }

        //fetch employers  count
        const employerCount = await User.countDocuments({ role: "employer" });
        if (!employerCount) {
            return res.status(404).json({
                success: false,
                message: "No employers  found"
            });;
        }

        //fetch job count 
        const jobCount = await Job.countDocuments();
        if (!jobCount) {
            return res.status(404).json({
                success: false,
                message: "No jobs  found"
            });;
        }

        return res.status(200).json({
            success: true,
            dashboard: {
                jobSeeker,
                employerCount,
                jobCount
            }
        });

    }
    catch (error) {
        //console.log(error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};


//fetch all users in one api
export const fetchUsers = async (req, res) => {
    try {
        const { user } = req;

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "You have to ber Logged in"
            })
        }

        //fetch all employers
        const employers = await User.find({ role: "employer" });
        if (!employers) {
            return res.status(404).json({
                success: false,
                message: "No employers found"
            })
        }

        //fetch all jobseekers
        const jobseekers = await User.find({ role: "jobseeker" });
        if (!jobseekers) {
            return res.status(404).json({
                success: false,
                message: "No job seekers found"
            })
        }

        return res.status(200).json({
            success: true,
            employers, jobseekers
        });
    }
    catch (error) {
        //console.log(error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};

//fetch all jobs
export const allJobs = async (req, res) => {
    try {
        const { user } = req;

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "You have to ber Logged in"
            })
        }

        //fetch jobs
        const jobData = await Job.find().sort({ createdAt: -1 });

        if (!jobData) {
            return res.status(404).json({
                success: false,
                message: "No jobs found"
            });
        }

        return res.status(200).json({
            success: true,
            jobData
        })

    } catch (error) {
        //console.log(error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};


