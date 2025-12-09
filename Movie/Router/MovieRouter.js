const express = require("express");
const { addmovie, getMovies, deleteMovie, updateMovie } = require("../Controller/Movie");

const U_router = express.Router();

U_router.post("/", addmovie);
U_router.get("/", getMovies);
U_router.delete("/:id", deleteMovie);
U_router.patch("/:id", updateMovie);

module.exports = U_router