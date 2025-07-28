const router = require("express").Router();

const tacheController = require("../controller/tacheController");

router.post("/add", tacheController.add)
router.get("/getalltasks", tacheController.getTasks)
router.get("/:id", tacheController.getTask)
router.post("/:id", tacheController.deleteTask)
module.exports = router;