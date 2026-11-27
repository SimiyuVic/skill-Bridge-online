import axios from "axios";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";

const EditJob = () => {

    const backendLink = useSelector((state) => state.prod.link);
    const { id } = useParams();
    const [jobTitle, setTitle] = useState("");
    const [location, setLocation] = useState("");
    const [jobDescription, setDescription] = useState("");
    const [jobRequirements, setRequirements] = useState("");
    const redirect = useNavigate();
    //console.log(id);

    useEffect(() => {
        const fetchJobDetails = async () => {
            try {
                const response = await axios.get(`${backendLink}/api/v1/auth/job-details/${id}`, {
                    withCredentials: true
                });

                //console.log(response);
                setTitle(response?.data.jobInfo.jobTitle || "");
                setLocation(response?.data.jobInfo.location || "");
                setDescription(response?.data.jobInfo.jobDescription || "");
                setRequirements(response?.data.jobInfo.jobRequirements || "");

            }
            catch (error) {
                //console.log(error);
                toast.error(error.response?.data.message || "Cannot fetch jobs");
            }
        }
        fetchJobDetails();
    }, [backendLink]);

    //edit jobs
    const editJob = async (e) => {
        e.preventDefault();
        const jobData = { jobTitle, location, jobDescription, jobRequirements };

        try {
            const response = await axios.put(`${backendLink}/api/v1/employer/edit-job/${id}`, jobData, {
                withCredentials: true
            });

            redirect("/employer/jobs");
            toast.success(response?.data.message);

        }
        catch (error) {
            //console.log(error);
            toast.error(error.response?.data.message || "Cannot edit job");
        }
    }


    return (
        <div>
            <div className="card shadow-sm p-3 border-0">
                <h5>
                    Edit Your Job
                </h5>
                <form onSubmit={editJob}>
                    <div className="mb-3">
                        <label className="form-label mb-2">
                            Job Title
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Job Title"
                            value={jobTitle}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>
                    <div className="mb-3">
                        <label class="form-label mb-2">
                            Job Location
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Job Title"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                        />
                    </div>
                    <div className="form-field mb-3">
                        <label className="form-label">Job Description</label>
                        <textarea
                            className="form-control"
                            rows="10"
                            value={jobDescription}
                            onChange={(e) => setDescription(e.target.value)}
                        ></textarea>
                    </div>
                    <div className="form-field mb-3">
                        <label className="form-label">Job Requirements</label>
                        <textarea
                            className="form-control"
                            rows="10"
                            value={jobRequirements}
                            onChange={(e) => setRequirements(e.target.value)}
                        ></textarea>
                    </div>
                    <div className="mb-3">
                        <button className="btn btn-primary">
                            Update Job
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default EditJob;