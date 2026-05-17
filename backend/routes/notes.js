// router.post("/", async (req, res) => {
//     console.log("DATA RECEIVED:", req.body);

//     const note = new Note(req.body);
//     const saved = await note.save();

//     res.json(saved);
// });






const express = require("express");
const router = express.Router();
const Note = require("../models/Note");

// GET all notes
router.get("/", async (req, res) => {
    try {
        const notes = await Note.find();
        res.json(notes);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// CREATE a note
router.post("/", async (req, res) => {
    try {
        console.log("DATA RECEIVED:", req.body);
        const note = new Note(req.body);
        const saved = await note.save();
        res.json(saved);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// UPDATE a note
router.put("/:id", async (req, res) => {
    try {
        const updated = await Note.findByIdAndUpdate(
            req.params.id,
            { title: req.body.title, content: req.body.content },
            { new: true, runValidators: true }
        );
        if (!updated) {
            return res.status(404).json({ error: "Note not found" });
        }
        res.json(updated);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE a note
router.delete("/:id", async (req, res) => {
    try {
        const deleted = await Note.findByIdAndDelete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ error: "Note not found" });
        }
        res.json({ message: "Note deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;