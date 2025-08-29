// routes/noteRoutes.js
const express = require("express");
const router = express.Router();
const { getNotes, createNote, deleteNote } = require("../controllers/notesController");
const authMiddleware = require("../middleware/authMiddleware");

router.use(authMiddleware); // all note routes require login

router.get("/", getNotes);
router.post("/", createNote);
router.delete("/:id", deleteNote);

module.exports = router;
