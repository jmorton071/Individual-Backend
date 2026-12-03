const express = require("express");
const router = express.Router();
const controller = require("../controller/inventoryController")

router.route("/")
    .get(controller.listInventory)
    .post(controller.addItem);

router.route("/:id")
    .get(controller.getItem)
    .put(controller.updateItem)
    .delete(controller.deleteItem);

module.exports = router;