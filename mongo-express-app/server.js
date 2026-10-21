import express from "express";
import { MongoClient, ObjectId } from "mongodb";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB connection
const Mongo_URL =
  "mongodb://admin:admin123@localhost:27017";

const dbName = "books";

const client = new MongoClient(Mongo_URL);

let db;

// Connect to MongoDB
client.connect()
  .then(() => {

    console.log("Connected to MongoDB");

    db = client.db(dbName);

  })
  .catch((err) => {

    console.error("Failed to connect to MongoDB", err);

  });


// =====================================================
// CREATE BOOK
// =====================================================

app.post("/api/v1/books", (req, res) => {

  const book = req.body;

  db.collection("books")
    .insertOne(book)
    .then((result) => {

      res.status(201).json({
        message: "Book created successfully",
        data: {
          _id: result.insertedId,
          ...book
        }
      });8

    })
    .catch((err) => {

      console.error(err);

      res.status(500).json({
        message: "Failed to create book",
        error: err.message
      });

    });

});


// =====================================================
// GET ALL BOOKS
// =====================================================

app.get("/api/v1/books", (req, res) => {

  const { category } = req.query;

  const filter = category
    ? { category: category }
    : {};

  db.collection("books")
    .find(filter)
    .toArray()
    .then((books) => {

      res.status(200).json({
        message: "Books retrieved successfully",
        data: books
      });

    })
    .catch((err) => {

      console.error(err);

      res.status(500).json({
        message: "Failed to retrieve books",
        error: err.message
      });

    });

});


// =====================================================
// GET BOOK BY ID
// =====================================================

app.get("/api/v1/books/:id", (req, res) => {

  const { id } = req.params;

  db.collection("books")
    .findOne({
      _id: new ObjectId(id)
    })
    .then((book) => {

      if (!book) {

        const error = new Error("Book not found");

        error.status = 404;

        throw error;

      }

      res.status(200).json({
        message: "Book retrieved successfully",
        data: book
      });

    })
    .catch((err) => {

      console.error(err);

      res.status(err.status || 500).json({
        message: err.message || "Failed to retrieve book"
      });

    });

});


// =====================================================
// UPDATE BOOK
// =====================================================

app.put("/api/v1/books/:id", (req, res) => {

  const { id } = req.params;

  const updatedBook = req.body;

  db.collection("books")
    .updateOne(
      {
        _id: new ObjectId(id)
      },
      {
        $set: updatedBook
      }
    )
    .then((result) => {

      if (result.matchedCount === 0) {

        const error = new Error("Book not found");

        error.status = 404;

        throw error;

      }

      res.status(200).json({
        message: "Book updated successfully",
        data: updatedBook
      });

    })
    .catch((err) => {

      console.error(err);

      res.status(err.status || 500).json({
        message: err.message || "Failed to update book"
      });

    });

});


// =====================================================
// DELETE BOOK
// =====================================================

app.delete("/api/v1/books/:id", (req, res) => {

  const { id } = req.params;

  db.collection("books")
    .deleteOne({
      _id: new ObjectId(id)
    })
    .then((result) => {

      if (result.deletedCount === 0) {

        const error = new Error("Book not found");

        error.status = 404;

        throw error;

      }

      res.status(200).json({
        message: "Book deleted successfully"
      });

    })
    .catch((err) => {

      console.error(err);

      res.status(err.status || 500).json({
        message: err.message || "Failed to delete book"
      });

    });

});


// =====================================================
// 404 ROUTE
// =====================================================

app.use((req, res) => {

  res.status(404).json({
    message: "Route not found"
  });

});


// =====================================================
// ERROR HANDLING MIDDLEWARE
// =====================================================

app.use((err, req, res, next) => {

  const status = err.status || 500;

  const message =
    err.message || "Internal server error";

  res.status(status).json({
    message: message
  });

});


// =====================================================
// START SERVER
// =====================================================

const PORT = 8000;

app.listen(PORT, () => {

  console.log(`Server running on port http://localhost:${PORT}`);

});