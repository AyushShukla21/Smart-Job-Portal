const Application = require("../models/Application");
exports.applyJob = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "Resume file is required" });
    }

    const application = await Application.create({
      jobId: req.body.jobId,
      candidateId: req.user.id,
      resume: req.file.filename
    });

    res.status(201).json({ message: "Job applied successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
// VIEW APPLICANTS (Recruiter)
exports.getApplicants = async (req, res) => {
  try {
    const applications = await Application.find()
      .populate("candidateId", "name email")
      .populate("jobId", "title");

    res.json(applications);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

