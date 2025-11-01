const Membership = require("../models/Membership");

exports.getAllMemberships = async (req, res) => {
  try {
    const list = await Membership.find();
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMembershipById = async (req, res) => {
  try {
    const item = await Membership.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Membership not found" });
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createMembership = async (req, res) => {
  try {
    const item = new Membership(req.body);
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateMembership = async (req, res) => {
  try {
    const item = await Membership.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!item) return res.status(404).json({ message: "Membership not found" });
    res.json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteMembership = async (req, res) => {
  try {
    const item = await Membership.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: "Membership not found" });
    res.json({ message: "Membership deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
