const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/gymDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Schema
const MemberSchema = new mongoose.Schema({
  name: String,
  phone: String,
  plan: String,
  expiryDate: String
});

const Member = mongoose.model("Member", MemberSchema);

// Routes

// Add member
app.post("/add-member", async (req, res) => {
  const member = new Member(req.body);
  await member.save();
  res.send("Member Added");
});

// Get members
app.get("/members", async (req, res) => {
  const members = await Member.find();
  res.json(members);
});

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});