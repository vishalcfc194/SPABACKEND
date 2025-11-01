const Bill = require("../models/Bill");
const Client = require("../models/Client");
const Staff = require("../models/Staff");
const mongoose = require("mongoose");

exports.getAllBills = async (req, res) => {
  try {
    const bills = await Bill.find()
      .populate("client")
      .populate("staff")
      .populate("items.service")
      .populate("items.membership");
    res.json(bills);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getBillById = async (req, res) => {
  try {
    const bill = await Bill.findById(req.params.id)
      .populate("client")
      .populate("staff")
      .populate("items.service")
      .populate("items.membership");
    if (!bill) return res.status(404).json({ message: "Bill not found" });
    res.json(bill);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createBill = async (req, res) => {
  try {
    const body = { ...req.body };
    // If client id provided, try to enrich the bill snapshot (name/phone/address)
    if (body.client && mongoose.Types.ObjectId.isValid(body.client)) {
      try {
        const client = await Client.findById(body.client);
        if (client) {
          if (!body.clientName) body.clientName = client.name;
          if (!body.clientPhone) body.clientPhone = client.phone;
          if (!body.clientAddress) body.clientAddress = client.address;
        }
      } catch (err) {
        // if lookup fails, continue; validation will handle missing required later
      }
    }

    // If staff name provided, try to find and link staff by name
    if (body.staffName && !body.staff) {
      try {
        const staffMember = await Staff.findOne({ name: body.staffName });
        if (staffMember) {
          body.staff = staffMember._id;
        }
      } catch (err) {
        // if lookup fails, continue without staff id
      }
    }

    // derive subtotal from items if not provided
    const computedSubtotal = Array.isArray(body.items)
      ? body.items.reduce(
          (sum, it) => sum + Number(it.price || 0) * Number(it.quantity || 1),
          0
        )
      : 0;
    body.subtotal = body.subtotal != null ? body.subtotal : computedSubtotal;
    const pct = Number(body.discountPercent || 0);
    body.discountAmount = Math.max(0, Math.min(100, pct))
      ? (body.subtotal * Math.max(0, Math.min(100, pct))) / 100
      : 0;
    // total is subtotal - discount
    body.total = Number(
      body.total != null ? body.total : body.subtotal - body.discountAmount
    );

    const bill = new Bill(body);
    await bill.save();
    res.status(201).json(bill);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateBill = async (req, res) => {
  try {
    const body = { ...req.body };
    if (body.items || body.subtotal != null || body.discountPercent != null) {
      const computedSubtotal = Array.isArray(body.items)
        ? body.items.reduce(
            (sum, it) => sum + Number(it.price || 0) * Number(it.quantity || 1),
            0
          )
        : undefined;
      if (computedSubtotal !== undefined) body.subtotal = computedSubtotal;
      const pct = Number(body.discountPercent || 0);
      if (body.subtotal != null) {
        body.discountAmount = Math.max(0, Math.min(100, pct))
          ? (body.subtotal * Math.max(0, Math.min(100, pct))) / 100
          : 0;
        body.total = Number(
          body.total != null ? body.total : body.subtotal - body.discountAmount
        );
      }
    }

    const bill = await Bill.findByIdAndUpdate(req.params.id, body, {
      new: true,
    });
    if (!bill) return res.status(404).json({ message: "Bill not found" });
    res.json(bill);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteBill = async (req, res) => {
  try {
    const bill = await Bill.findByIdAndDelete(req.params.id);
    if (!bill) return res.status(404).json({ message: "Bill not found" });
    res.json({ message: "Bill deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
