const mongoose = require("mongoose");
const usermodal = mongoose.Schema({
    title: {
        type: String
    },
    genre: {
        type: String
    },
    year: {
        type: String
    },
    discription: {
        type: String
    }
})

const movieData = mongoose.model("Movie", usermodal);

module.exports = movieData