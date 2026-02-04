import React, { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [resume, setResume] = useState(null);

  useEffect(() => {
    API.get("/jobs").then((res) => setJobs(res.data));
  }, []);

  const applyJob = async () => {
    if (!selectedJob || !resume) {
      alert("Please select a job and upload a PDF resume");
      return;
    }

    const formData = new FormData();
    formData.append("jobId", selectedJob._id);
    formData.append("resume", resume);

    try {
      await API.post("/applications/apply", formData);
      alert("Job applied successfully");
      setSelectedJob(null);
      setResume(null);
    } catch (err) {
      alert("Error applying job");
    }
  };

  return (
    <>
      {/* NAVBAR */}
      <Navbar />

      {/* PAGE CONTENT */}
      <div className="min-h-screen bg-darkbg p-8">
        <h1 className="text-3xl font-bold text-center mb-8">
          Available Jobs
        </h1>

        {/* JOB LIST */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs.map((job) => (
            <div
              key={job._id}
              className={`bg-darkcard p-6 rounded-xl shadow cursor-pointer border-2 
    ${
      selectedJob?._id === job._id
        ? "border-accent"
        : "border-primary"
              }`}
              onClick={() => setSelectedJob(job)}
            >
              <h2 className="text-xl font-semibold text-textlight">{job.title}</h2>
<p className="text-textmuted mt-2">{job.description}</p>


              <div className="mt-4">
                <span className="bg-primary text-textlight px-2 py-1 rounded text-xs">Skills:</span>
                <div className="flex flex-wrap gap-2 mt-1">
                  {job.skills?.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* APPLY SECTION */}
        <div className="mt-12 max-w-lg mx-auto bg-darkcard p-6 rounded-xl shadow">

          <h2 className="text-2xl font-semibold mb-4 text-center">
            Apply for Job
          </h2>

          {selectedJob ? (
            <>
              <p className="mb-4 text-center">
                Applying for:{" "}
                <span className="font-semibold">
                  {selectedJob.title}
                </span>
              </p>

              <input
                type="file"
                accept=".pdf"
                onChange={(e) => setResume(e.target.files[0])}
                className="w-full mb-4"
              />

              <button
                onClick={applyJob}
               className="w-full bg-accent text-white py-2 rounded-lg hover:opacity-90"
              >
                Apply Now
              </button>
            </>
          ) : (
            <p className="text-center text-gray-500">
              Select a job above to apply
            </p>
          )}
        </div>
      </div>
    </>
  );
}

export default Jobs;
