const express = require("express");
const router = express.Router();
const Movie = require("../models/movie.model");

// GET 
router.get("/", async (req, res) => {
  try {
    const movies = await Movie.find();
    return res.status(200).json(movies);
  } catch (err) {
    return res.status(500).json({ error: "Error obteniendo películas" });
  }
});

// POST (punto 2)
router.post("/", async (req, res) => {
  try {
    const { title, director, year, genre } = req.body;

    if (!title) return res.status(400).json({ error: "title es obligatorio" });

    const movie = await Movie.create({ title, director, year, genre });
    return res.status(201).json(movie);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

// PUT (punto 3)
router.put("/:id", async (req, res) => {
  try {
    const updated = await Movie.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!updated) return res.status(404).json({ error: "Película no encontrada" });

    return res.status(200).json(updated);
  } catch (err) {
    return res.status(400).json({ error: "ID inválido o datos incorrectos" });
  }
});

// DELETE (punto 4)
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Movie.findByIdAndDelete(req.params.id);

    if (!deleted) return res.status(404).json({ error: "Película no encontrada" });

    return res.status(200).json({ message: "Película eliminada" });
  } catch (err) {
    return res.status(400).json({ error: "ID inválido" });
  }
});

module.exports = router;