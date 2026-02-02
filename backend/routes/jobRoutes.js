const express = require("express");
const auth = require("../middleware/authMiddleware");
const isRecruiter = require("../middleware/roleMiddleware");
const { createJob, getJobs } = require("../controllers/jobController");

const router = express.Router();

router.post("/", auth, isRecruiter, createJob);
router.get("/", getJobs);

module.exports = router;
