import { useState } from "react";
import "./App.css";

function Header({ workoutType, completedExercises, remainingExercises }) {
  return (
    <header>
      <h1>Workout Tracker</h1>

      <p>
        Today's Workout: <strong>{workoutType}</strong>
      </p>

      <p>
        Completed: {completedExercises} | Remaining: {remainingExercises}
      </p>
    </header>
  );
}

function DaySelector({ days, selectedDay, onSelectDay }) {
  return (
    <div className="days">
      {days.map((day) => (
        <button
          key={day.name}
          className={selectedDay === day.name ? "selected" : ""}
          onClick={() => onSelectDay(day.name)}
        >
          {day.name}
          <span>{day.type}</span>
        </button>
      ))}
    </div>
  );
}

function ExerciseForm({ onAddExercise }) {
  const [text, setText] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedText = text.trim();

    if (trimmedText === "") {
      alert("Please enter an exercise.");
      return;
    }

    onAddExercise(trimmedText);
    setText("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Add an exercise"
      />

      <button type="submit">Add Exercise</button>
    </form>
  );
}

function ExerciseItem({ exercise, onCompleteExercise }) {
  return (
    <li>
      <span className={exercise.completed ? "completed" : ""}>
        {exercise.name}
      </span>

      <button onClick={() => onCompleteExercise(exercise.id)}>
        {exercise.completed ? "Completed" : "Complete"}
      </button>
    </li>
  );
}

function ExerciseList({ exercises, onCompleteExercise }) {
  if (exercises.length === 0) {
    return <p>No exercises yet. Add one above.</p>;
  }

  return (
    <ul>
      {exercises.map((exercise) => (
        <ExerciseItem
          key={exercise.id}
          exercise={exercise}
          onCompleteExercise={onCompleteExercise}
        />
      ))}
    </ul>
  );
}

export default function App() {
  const [selectedDay, setSelectedDay] = useState("Monday");

  const [days, setDays] = useState([
    {
      name: "Monday",
      type: "Push",
      exercises: [
        { id: 1, name: "Bench Press", completed: false },
        { id: 2, name: "Shoulder Press", completed: false },
        { id: 3, name: "Lateral Raise", completed: false },
        { id: 4, name: "Tricep Pushdown", completed: false },
      ],
    },

    {
      name: "Tuesday",
      type: "Pull",
      exercises: [
        { id: 5, name: "Lat Pulldown", completed: false },
        { id: 6, name: "Barbell Row", completed: false },
        { id: 7, name: "Face Pull", completed: false },
        { id: 8, name: "Bicep Curl", completed: false },
      ],
    },

    {
      name: "Wednesday",
      type: "Legs",
      exercises: [
        { id: 9, name: "Squat", completed: false },
        { id: 10, name: "Leg Press", completed: false },
        { id: 11, name: "Leg Curl", completed: false },
        { id: 12, name: "Calf Raise", completed: false },
      ],
    },

    {
      name: "Thursday",
      type: "Rest",
      exercises: [],
    },

    {
      name: "Friday",
      type: "Push",
      exercises: [
        { id: 13, name: "Incline Bench Press", completed: false },
        { id: 14, name: "Shoulder Press", completed: false },
        { id: 15, name: "Lateral Raise", completed: false },
        { id: 16, name: "Tricep Extension", completed: false },
      ],
    },

    {
      name: "Saturday",
      type: "Pull",
      exercises: [
        { id: 17, name: "Pull Ups", completed: false },
        { id: 18, name: "Cable Row", completed: false },
        { id: 19, name: "Rear Delt Fly", completed: false },
        { id: 20, name: "Hammer Curl", completed: false },
      ],
    },

    {
      name: "Sunday",
      type: "Legs",
      exercises: [
        { id: 21, name: "Deadlift", completed: false },
        { id: 22, name: "Lunges", completed: false },
        { id: 23, name: "Leg Extension", completed: false },
        { id: 24, name: "Calf Raise", completed: false },
      ],
    },
  ]);

  const selectedDayData = days.find(
    (day) => day.name === selectedDay
  );

  function handleSelectDay(dayName) {
    setSelectedDay(dayName);
  }

  function handleAddExercise(exerciseName) {
    const newExercise = {
      id: Date.now(),
      name: exerciseName,
      completed: false,
    };

    const updatedDays = days.map((day) => {
      if (day.name === selectedDay) {
        return {
          ...day,
          exercises: [...day.exercises, newExercise],
        };
      }

      return day;
    });

    setDays(updatedDays);
  }

  async function handleCompleteExercise(id) {
    const currentDay = days.find(
      (day) => day.name === selectedDay
    );

    const exercise = currentDay.exercises.find(
      (exercise) => exercise.id === id
    );

    if (!exercise.completed) {
      try {
        const response = await fetch(
          "http://localhost:3000/complete",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              day: selectedDay,
              exercise: exercise.name,
            }),
          }
        );

        if (!response.ok) {
          alert("Could not save workout.");
          return;
        }
      } catch (error) {
        console.error(error);
        alert("Could not connect to the server.");
        return;
      }
    }

    const updatedDays = days.map((day) => {
      if (day.name === selectedDay) {
        return {
          ...day,
          exercises: day.exercises.map((exercise) => {
            if (exercise.id === id) {
              return {
                ...exercise,
                completed: !exercise.completed,
              };
            }

            return exercise;
          }),
        };
      }

      return day;
    });

    setDays(updatedDays);
  }

  const completedExercises = selectedDayData.exercises.filter(
    (exercise) => exercise.completed
  ).length;

  const remainingExercises =
    selectedDayData.exercises.length - completedExercises;

  return (
    <main>
      <Header
        workoutType={selectedDayData.type}
        completedExercises={completedExercises}
        remainingExercises={remainingExercises}
      />

      <DaySelector
        days={days}
        selectedDay={selectedDay}
        onSelectDay={handleSelectDay}
      />

      <section className="workout">
        <h2>{selectedDayData.type} Workout</h2>

        {selectedDayData.type !== "Rest" && (
          <ExerciseForm onAddExercise={handleAddExercise} />
        )}

        {selectedDayData.type === "Rest" ? (
          <p className="rest">Today is a rest day.</p>
        ) : (
          <ExerciseList
            exercises={selectedDayData.exercises}
            onCompleteExercise={handleCompleteExercise}
          />
        )}
      </section>
    </main>
  );
}