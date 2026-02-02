const Job = require("../models/Job");

// CREATE JOB (Recruiter only)
exports.createJob = async (req, res) => {
  try {
    const { title, description, skills } = req.body;

    const job = await Job.create({
      title,
      description,
      skills,
      recruiterId: req.user.id
    });

    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET ALL JOBS (Public)
exports.getJobs = async (req, res) => {
  const jobs = await Job.find().populate("recruiterId", "name email");
  res.json(jobs);
};
