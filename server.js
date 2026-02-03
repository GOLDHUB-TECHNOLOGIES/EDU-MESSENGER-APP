require("dotenv").config(); 

const express = require("express");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const path = require("path");
const Message = require("./model/message");

const app = express();
const PORT = process.env.PORT || 5000;

/* ================= MIDDLEWARES ================= */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

/* ================= VIEW ENGINE ================= */
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

/* ================= DATABASE ================= */
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.error("MongoDB connection error:", err));

/* ================= ROUTES ================= */

// Homepage → render messages
app.get("/", async (req, res) => {
    try {
        const messages = await Message.find().sort({ createdAt: -1 });
        res.render("index", { messages });
    } catch (err) {
        console.error("Error retrieving messages:", err);
        res.status(500).send("Error retrieving messages");
    }
});

/* ================= API ROUTES ================= */

// Fetch all messages (JSON)
app.get("/api/messages", async (req, res) => {
    try {
        const messages = await Message.find().sort({ createdAt: -1 });
        res.json({ success: true, data: messages });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: "Failed to fetch messages" });
    }
});

// Create new message (JSON)
app.post("/api/messages", async (req, res) => {
    try {
        const { name, email, message } = req.body;
        const newMsg = await Message.create({ name, email, message });
        res.status(201).json({ success: true, data: newMsg });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: "Failed to save message" });
    }
});

// Delete message (JSON)
app.delete("/api/messages/:id", async (req, res) => {
    try {
        const { id } = req.params;
        await Message.findByIdAndDelete(id);
        res.json({ success: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: "Failed to delete message" });
    }
});

/* ================= SERVER ================= */
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
