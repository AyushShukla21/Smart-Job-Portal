import React, { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Applicants() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    API.get("/applications")
      .then((res) => setApplications(res.data))
      .catch(() => alert("Access denied or error"));
  }, []);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100 p-8">
        <h1 className="text-3xl font-bold text-center mb-8">
          Job Applicants
        </h1>

        <div className="overflow-x-auto">
          <table className="w-full bg-white rounded-lg shadow">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="p-3 text-left">Candidate</th>
                <th className="p-3 text-left">Email</th>
                <th className="p-3 text-left">Job</th>
                <th className="p-3 text-left">Resume</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr
                  key={app._id}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="p-3">
                    {app.candidateId?.name}
                  </td>
                  <td className="p-3">
                    {app.candidateId?.email}
                  </td>
                  <td className="p-3">
                    {app.jobId?.title}
                  </td>
                  <td className="p-3">
                    <a
                      href={`http://localhost:5000/uploads/${app.resume}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600 underline"
                    >
                      View Resume
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {applications.length === 0 && (
            <p className="text-center mt-6 text-gray-500">
              No applicants found
            </p>
          )}
        </div>
      </div>
    </>
  );
}

export default Applicants;
