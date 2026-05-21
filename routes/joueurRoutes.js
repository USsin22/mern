const router = require("express").Router();
const Joueur = require("../model/Joueur");



app.get("/", (req, res) => {
    const joueurs = Joueur.find().populate("equipe");
    res.status(200).send(joueurs);
    if(!joueurs){
        res.status(404).json({message: "Joueurs not found"});
    }
});

// app.get("/:id", async (req, res) => {
//     const joueur = await joueurs.findOne({id: req.params.id});
//     // const joueur = await joueurs.findId(req.params.id);
//     res.status(200).json(joueur);

//     if(!joueur){
//         res.status(404).json({message: "Joueur not found"});
//     }
// });


// GET ONE BY ID (Custom field "id")
router.get("/:id", async (req, res) => {
    try {
        const joueur = await Joueur.findOne({ id: req.params.id }).populate("equipe");
        
        if (!joueur) {
            return res.status(404).json({ message: "Joueur non trouvé" });
        }
        
        res.status(200).json(joueur);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


router.post("/", async (req, res) => {
    try {
        const joueur = new Joueur(req.body);
     await joueur.save();
        res.status(201).json(joueur);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});


module.exports = router;
