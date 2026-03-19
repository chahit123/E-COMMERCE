const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/ims");

const contactSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String,
});

const Contact = mongoose.model("Contact", contactSchema);
app.post("/contact", async (req, res) => {
  await Contact.create(req.body);
  res.send("Saved");
});
app.get("/admin/messages", async (req, res) => {
  const data = await Contact.find();
  res.json(data);
});
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));
app.use("/admin", express.static("admin"));

app.listen(3000, () => console.log("Server running on port 3000"));
