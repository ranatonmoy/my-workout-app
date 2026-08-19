const cors = require("cors");
const express = require("express");
const db = require("./db");

const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
  }),
);

app.use(express.json());


app.get("/", (req, res) => {
  res.send("Workout Server is running!");
                                                                                                                                                                                                                                                                              });


app.get("/history", (req, res) => {
  const history = db
    .prepare("SELECT * FROM workout_history")
    .all();

  res.json(history);
});


app.post("/complete", (req, res) => {
  const { day, exercise } = req.body;

  if (!day || !exercise) {
    return res.status(400).json({
      message: "Day and exercise are required.",
    });
  }

  db.prepare(
    "INSERT INTO workout_history (day, exercise) VALUES (?, ?)"
  ).run(day, exercise);

  res.json({
    message: "Workout saved successfully!",
  });
});


app.delete("/history/:id", (req, res) => {
  const id = Number(req.params.id);

  db.prepare(
    "DELETE FROM workout_history WHERE id = ?"
  ).run(id);

  res.json({
    message: "Workout history deleted.",
  });
});


app.listen(3000, () => {
  console.log("Server is running on port 3000");
});