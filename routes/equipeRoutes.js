const router = require("express").Router();
const Equipe = require("../model/equipe");


router.get("/", async (req, res) => {

    try {
        const equipes = await Equipe.find();
        res.json(equipes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// GET ONE BY ID (Custom field "id")
router.get("/:id", async (req, res) => {
    try {
        const equipe = await Equipe.findOne({ id: req.params.id });
        if (!equipe) return res.status(404).json({ message: "Equipe non trouvée" });
        res.json(equipe);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


router.post("/", async (req, res) => {
    try {
        const equipe = new Equipe(req.body);
        await equipe.save();
        res.status(201).json(equipe);
        
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
