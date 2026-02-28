const express = require("express");
const connectDB = require("./config/db");
const movieRoutes = require("./routes/movie.routes");

const app = express();
app.use(express.json());

connectDB();

app.use("/movies", movieRoutes);

// control básico de errores/rutas (punto 5)
app.use((req, res) => res.status(404).json({ error: "Ruta no encontrada" }));

app.listen(3000, () => console.log("✅ Server on http://localhost:3000"));