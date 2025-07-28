const tacheModel = require("../model/tacheModel");

module.exports.ajouter = async (req, res) => {
    const {description, status} = req.body;
    try {
        const task = tacheModel.create({
            description,
            status,
        });
        res.status(201).json(task._id);
    } catch (e) {

    }
};