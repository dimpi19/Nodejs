const movieData = require("../MovieModel/MovieModel");

const addmovie = async (req, res) => {
    const data = await movieData.create(req.body);
    res.send(data);
}

const getMovies = async (req, res) => {
    const data = await movieData.find({});
    res.send(data)
}

const deleteMovie = async (req, res) => {
    const id = req.params.id;
    await movieData.findByIdAndDelete(id)
    res.send("success")
}
const updateMovie = async (req, res) => {
    const id = req.params.id;
    const data = await movieData.findByIdAndUpdate(id, req.body);
    res.send(data)
}

module.exports = {
    addmovie,
    getMovies,
    deleteMovie,
    updateMovie
}