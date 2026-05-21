const mongoose = require("mongoose");

const equipeSchema = new mongoose.Schema({
    id: {
        type: Number,
        unique: true
    },
    nom: {
        type: String,
        required: true
    },
    ville: {
        type: String,
        required: true
    },
});

module.exports = mongoose.model("Equipe", equipeSchema);