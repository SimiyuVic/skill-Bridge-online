import { Link, useParams } from "react-router-dom"
import { CiLocationOn } from "react-icons/ci";
import { IoBriefcaseOutline } from "react-icons/io5";
import axios from "axios";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";



const JobDetails = () => {

    const { id } = useParams();
    const backendLink = useSelector((state) => state.prod.link);
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(false);
    const user = useSelector((state) => state.auth.user);

    useEffect(() => {
        const fetchJobDetails = async () => {
            try {
                const response = await axios.get(`${backendLink}/api/v1/auth/job-details/${id}`, {
                    withCredentials: true
                });

                //console.log(response?.data.jobInfo);
                setJob(response?.data.jobInfo);

            }
            catch (error) {
                //console.log(error);
                toast.error(error.response?.data.message);
            }
        }
        fetchJobDetails();
    }, [backendLink]);


    return (
        <div>
            <div className="container mt-3">
                {loading && (
                    <div className="d-flex align-items-center gap-2 text-success fw-semibold">
                        <div className="spinner-border spinner-border-sm" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                        <span>Loading job details, please wait...</span>
                    </div>
                )}
                {job &&
                    <div className="row gap-4">
                        <div className="col-md-7">
                            <div className="card border-0 shadow-sm p-3">
                                <h4>
                                    {job.jobTitle}
                                </h4>
                                <h6 className="text-primary">
                                    {job.companyName}
                                </h6>
                                <span className="border-bottom my-2" />
                                <div className="d-flex justify-content-between">
                                    <span>
                                        <h6>Location</h6>
                                        <CiLocationOn /> {job.location}
                                    </span>
                                    <span>
                                        <h6>Employment Type</h6>
                                        <IoBriefcaseOutline /> {job.employmentType}
                                    </span>
                                </div>
                                <h6 className="my-3"> Job Description</h6>
                                <p>
                                    {job.jobDescription}
                                </p>
                                <h6>
                                    Job Requirements
                                </h6>
                                <p>
                                    {job.jobRequirements}
                                </p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            {
                                user?.role === "jobseeker" ? (
                                    <div className="card border-0 shadow-sm p-3">
                                        <h5 className="p-2">
                                            Interested in this job?
                                        </h5>
                                        <small className="p-2 text-muted">
                                            Apply now and take next steps towards your career.
                                        </small>
                                        <Link className="btn btn-primary btn-sm">
                                            Apply Now
                                        </Link>
                                    </div>
                                ) : (
                                    <div className="card border-0 shadow-sm p-3">
                                        <h5 className="p-2">
                                            Find This Job Offesnive
                                        </h5>
                                        <small className="p-2 text-muted">
                                            Report It
                                        </small>
                                        <Link className="btn btn-primary btn-sm">
                                           Report Job
                                        </Link>
                                    </div>
                                    )
                            }
                        </div>
                    </div>
                }
            </div>
        </div>
    );
}

export default JobDetails;