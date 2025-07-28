const tacheModel = require("../model/tacheModel");

module.exports.add = async (req, res) => {
    const {description, status} = req.body;
    try {
        const task = tacheModel.create({
            description,
            status,
        });
        res.status(201).json(task._id);
    } catch (e) {
        console.error("Erreur lors de l'ajout", e);
    }
};

module.exports.getTasks = async (req, res) => {
    try {
        const tasks = await tacheModel.find();
        return res.status(200).json(tasks);
    } catch (e) {
        console.error("Erreur lors de la récupération", e);
    }
};

const ObjectID = require("mongoose").Types.ObjectId;

module.exports.getTask = async (req, res) => {
    const taskID = req.params.id;
    if (!ObjectID.isValid(taskID)) {
        return res.status(400).json("Entrer un ID valide");
    }
    try {
        const task = await tacheModel.findById(taskID)
        return res.status(200).json(task);
    } catch (error) {
        console.error("Erreur lors de la récupération de la tâche :", error);
        return res.status(500).send("Erreur serveur");
    }
};