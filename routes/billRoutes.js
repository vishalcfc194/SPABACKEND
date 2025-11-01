const express = require("express");
const router = express.Router();
const controller = require("../controllers/billController");

router.get("/", controller.getAllBills);
router.get("/:id", controller.getBillById);
router.post("/", controller.createBill);
router.put("/:id", controller.updateBill);
router.delete("/:id", controller.deleteBill);

module.exports = router;
