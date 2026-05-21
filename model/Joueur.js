const mongoose = require("mongoose");

const joueurSchema = new mongoose.Schema({
    id: {
        type: Number,
        unique: true
    },
    nom: {
        type: String,
        required: true
    },

    age: Number,

    poste: String,

    equipe: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Equipe"
    }
});

module.exports = mongoose.model("Joueur", joueurSchema);