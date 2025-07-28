const router = require("express").Router();

const tacheController = require("../controller/tacheController");

router.post("/add", tacheController.ajouter)
module.exports = router;