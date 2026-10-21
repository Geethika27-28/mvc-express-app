
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 8000;
const MONGO_URL = process.env.MONGO_URL;

const app = express();

app.use(express.json());
// MongoDB connection
mongoose.connect(MONGO_URL)
  .then(() => {
    console.log("Connected to MongoDB");

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Problem while connecting to MongoDB:", err);
  });

// Movie Schema
const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  director: String,
  category: {
    type: String,
    required: true,
  },
  year: {
    type: Number,
    required: true,
  },
});

// Movie Model
const Movie = mongoose.model("Movie", movieSchema);

// CREATE: Add a new movie
app.post("/api/v1/movies", async (req, res, next) => {
  try {
    const movie = new Movie(req.body);
    const result = await movie.save();

    res.status(201).json({
      message: "Movie created successfully",
      data: result,
    });
  } catch (err) {
    err.message = "Problem while creating movie";
    next(err);
  }
});

// READ: Retrieve all movies, optionally by category
app.get("/api/v1/movies", async (req, res, next) => {
  try {
    const { category } = req.query;
    const filters = category ? { category } : {};

    const result = await Movie.find(filters);

    res.status(200).json({
      message: "Movies retrieved successfully",
      data: result,
    });
  } catch (err) {
    err.message = "Problem while retrieving movies";
    next(err);
  }
});

// READ: Retrieve a movie by ID
app.get("/api/v1/movies/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await Movie.findById(id);

    if (!result) {
      return res.status(404).json({
        message: "Movie not found",
      });
    }

    res.status(200).json({
      message: "Movie retrieved by ID successfully",
      data: result,
    });
  } catch (err) {
    next(err);
  }
});

// UPDATE: Update a movie by ID
app.put("/api/v1/movies/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const result = await Movie.findByIdAndUpdate(
      id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!result) {
      return res.status(404).json({
        message: "Movie not found",
      });
    }

    res.status(200).json({
      message: "Movie updated successfully",
      data: result,
    });
  } catch (err) {
    err.message = "Problem while updating movie";
    next(err);
  }
});

// DELETE: Delete a movie by ID
app.delete("/api/v1/movies/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await Movie.findByIdAndDelete(id);

    if (!result) {
      return res.status(404).json({
        message: "Movie not found",
      });
    }

    res.status(200).json({
      message: "Movie deleted successfully",
      data: result,
    });
  } catch (err) {
    err.message = "Problem while deleting movie";
    next(err);
  }
});

// 404: Route not found
app.use((req, res, next) => {
  const err = new Error("Route not found");
  err.status = 404;
  next(err);
});

// Error-handling middleware
app.use((err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || "Internal server error";

  res.status(status).json({
    message,
  });
});

app.listen(PORT,() => {
    console.log(`Server is running on http://localhost:${PORT}`);
});