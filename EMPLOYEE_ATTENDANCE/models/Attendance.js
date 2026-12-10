const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  facultyId: String,
  date: String,
  status: String,
});

module.exports = mongoose.model("Attendance", attendanceSchema);
