
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const Faculty = require("./models/Faculty");
const Attendance = require("./models/Attendance");
const auth = require("./middleware/auth");

const app = express();
app.use(express.json());

const PORT = process.env.PORT; 

mongoose.connect(process.env.MONGO_URI).then(() => console.log("MongoDB connected")).catch((err) => console.log(err));

function getToday() {
  return new Date().toISOString().split("T")[0];
}


app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const oldUser = await Faculty.findOne({ email });
    if (oldUser) {
      return res.json({ message: "Email allready " });
    }

    const hashPassword = await bcrypt.hash(password, 10);
    await Faculty.create({ name, email, password: hashPassword });

    res.json({ message: "Register success fully" });
  } catch (error) {
    res.json({ message: "Register not success fully" }); 
  }
});


app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await Faculty.findOne({ email });
    if (!user) {
      return res.json({ message: "User not exist" }); 
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.json({ message: "Password wrong" }); 
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.json({ message: "Login success fully", token });
  } catch (error) {
    res.json({ message: "Login  not success fully" }); 
  }
});

app.post("/attendance", auth, async (req, res) => {
  try {
    const today = getToday();

    const already = await Attendance.findOne({
      facultyId: req.user.id,
      date: today,
    });
    if (already) {
      return res.json({ message: " allready attendance " });
    }

    const data = await Attendance.create({
      facultyId: req.user.id,
      date: today,
      status: "Present",
    });

    res.json({ message: "Attendance mark success fully", data });
  } catch (error) {
    res.json({ message: "Attendance mark not  success fully" }); 
  }
});


app.get("/attendance/today", auth, async (req, res) => {
  try {
    const data = await Attendance.find({ date: getToday() });
    res.json(data);
  } catch (error) {
    res.json({ message: "Attendance today not  success fully" }); 
  }
});


app.get("/attendance", auth, async (req, res) => {
  try {
    const date = req.query.date;
    const data = await Attendance.find({ date: date });
    res.json(data);
  } catch (error) {
    res.json({ message: "attendance success" }); 
  }
});



app.listen(PORT, () => {
  console.log("Server runing ");
});