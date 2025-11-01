const Client = require("../models/Client");
const Membership = require("../models/Membership");
const mongoose = require("mongoose");

exports.getAllClients = async (req, res) => {
  try {
    const clients = await Client.find().populate("membership");
    res.json(clients);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getClientById = async (req, res) => {
  try {
    const client = await Client.findById(req.params.id).populate("membership");
    if (!client) return res.status(404).json({ message: "Client not found" });
    res.json(client);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createClient = async (req, res) => {
  try {
    const body = { ...req.body };
    // If membership provided, try to resolve to an ObjectId.
    if (body.membership) {
      if (mongoose.Types.ObjectId.isValid(body.membership)) {
        // already an id
      } else {
        const m = await Membership.findOne({ name: body.membership });
        if (m) {
          body.membership = m._id;
        } else {
          return res
            .status(400)
            .json({ message: "Invalid membership id or name" });
        }
      }
    }

    const client = new Client(body);
    await client.save();
    res.status(201).json(client);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateClient = async (req, res) => {
  try {
    const body = { ...req.body };
    if (body.membership) {
      if (mongoose.Types.ObjectId.isValid(body.membership)) {
        // ok
      } else {
        const m = await Membership.findOne({ name: body.membership });
        if (m) body.membership = m._id;
        else
          return res
            .status(400)
            .json({ message: "Invalid membership id or name" });
      }
    }

    const client = await Client.findByIdAndUpdate(req.params.id, body, {
      new: true,
    });
    if (!client) return res.status(404).json({ message: "Client not found" });
    res.json(client);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteClient = async (req, res) => {
  try {
    const client = await Client.findByIdAndDelete(req.params.id);
    if (!client) return res.status(404).json({ message: "Client not found" });
    res.json({ message: "Client deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
