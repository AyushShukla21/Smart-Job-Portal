const express = require("express");
const auth = require("../middleware/authMiddleware");
const isRecruiter = require("../middleware/roleMiddleware");
const upload = require("../middleware/upload");
const {
  applyJob,
  getApplicants
} = require("../controllers/applicationController");

const router = express.Router();

router.post("/apply", auth, upload.single("resume"), applyJob);
router.get("/", auth, isRecruiter, getApplicants);

module.exports = router;
