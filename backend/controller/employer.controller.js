import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import Job from "../models/job.model.js";

//register employer account
export const createEmployer = async (req, res) => {
    try {
        const { fullname, email, phone, location, password } = req.body;

        //form validation
        if (!fullname || !email || !phone || !location || !password) {
            return res.status(400).json({
                success: false,
                message: "All Fields are Required!"
            });
        }

        const normalizedEmail = email.toLowerCase().trim();

        //check if user email already exists.
        const existingUser = await User.findOne({ email: normalizedEmail });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Company with this email already Exists!"
            });
        }

        //check phone number
        const existingPhone = await User.findOne({ phone });
        if (existingPhone) {
            return res.status(409).json({
                success: false,
                message: "Phone number already taken"
            });
        }

        //check password and hash it or encrypt it
        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password has to be atleast 8 characters"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        //save the user to the database
        const newEmployer = new User({
            fullname,
            email: normalizedEmail,
            phone,
            location,
            password: hashedPassword,
            role: "employer"
        });

        await newEmployer.save(); //saves the new employer permanantly to the database.

        return res.status(201).json({
            success: true,
            message: `Company with name ${fullname} created`
        });

    }
    catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong",
        });
    }
};

//post a job
export const postJob = async (req, res) => {

    //receive user details from middleware
    const { user } = req;

    try {
        const { jobTitle, location, employmentType, jobDescription, jobRequirements, experience, deadline } = req.body;

        //form validation
        if (!jobTitle || !location || !employmentType || !jobDescription || !jobRequirements || !experience || !deadline) {
            return res.status(400).json({
                success: false,
                message: "All Fields required"
            });
        }

        const postThisJob = new Job({
            jobTitle,
            companyName: user.fullname,
            location,
            employmentType,
            jobDescription,
            jobRequirements,
            experience,
            deadline,
            employer: user._id,
            paymentStatus: "unpaid",
            isPublished: false
        });

        await postThisJob.save();

        return res.status(201).json({
            succcess: true,
            message: "Job created, but not published"
        });
    }
    catch (error) {
        //console.log(error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
}


//fetch jobs as per the employer who posted it
export const fetchJobsEmployer = async (req, res) => {
    try {
        const { user } = req;

        const jobs = await Job.find({ employer: user._id });
        if (!jobs) {
            return res.status(404).json({
                success: false,
                message: "No jobs found"
            });
        }

        return res.status(200).json({
            success: true,
            jobs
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

//edit job,
export const editJob = async (req, res) => {
    try {
        const jobId = req.params.id;

        if (!jobId) {
            return res.status(404).json({
                success: false,
                message: "Job does not exist"
            });
        }

        const { jobTitle, location, jobDescription, jobRequirements } = req.body;
        //form validation
        if (!jobTitle || !location || !jobDescription || !jobRequirements) {
            return res.status(400).json({
                success: false,
                message: "All job fields required"
            });
        }
        //update the job
        const updatedJob = await Job.findByIdAndUpdate(
            jobId,
            {
                $set: {
                    jobTitle,
                    location,
                    jobDescription,
                    jobRequirements
                }
            },
            {
                returnDocument: true, //return the modified documents
                runValidators: true //enforce schema 
            });

        if (!updatedJob) {
            return res.status(404).json({
                success: false,
                message: "Could not update job or job does not exist"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Job updated successfully"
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

//delete a job
export const deleteJob = async(req, res)=>{
    try{
        const { user } = req;
        const jobId = req.params.id;

        if (!jobId) {
            return res.status(404).json({
                success: false,
                message: "Job does not exist"
            });
        }

        //delete job if the job belongs to logged in employer
        const deletedJob = await Job.findOneAndDelete({
            _id: jobId,
            employer: req.user._id
        });

        if(!deletedJob){
            return res.status(404).json({
                success: false,
                message: "Job not found or you are not authorized to delete it"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Job deleted successfully"
        })
    }
    catch(error){
        //console.log(error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
}

