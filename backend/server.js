import express from "express";
import cors from "cors";
import filmsRouter from "./routes/films.js";
import charactersRouter from "./routes/characters.js";
import searchRouter from "./routes/search.js";

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

app.use("/api/films", filmsRouter);
app.use("/api/characters", charactersRouter);
app.use("/api/search", searchRouter);

app.get("/", (req, res) => {
  res.json({ message: "Ghibli API backend running" });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
