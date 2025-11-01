const express = require("express");
const router = express.Router();
const controller = require("../controllers/membershipController");

router.get("/", controller.getAllMemberships);
router.get("/:id", controller.getMembershipById);
router.post("/", controller.createMembership);
router.put("/:id", controller.updateMembership);
router.delete("/:id", controller.deleteMembership);

module.exports = router;
