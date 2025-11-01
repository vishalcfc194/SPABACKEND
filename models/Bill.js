const mongoose = require("mongoose");

const BillItemSchema = new mongoose.Schema({
  // item can be either a service or a membership plan
  itemType: { type: String, enum: ["service", "membership"], required: true },
  service: { type: mongoose.Schema.Types.ObjectId, ref: "Service" },
  membership: { type: mongoose.Schema.Types.ObjectId, ref: "Membership" },
  membershipName: { type: String },
  quantity: { type: Number, default: 1 },
  price: { type: Number, required: true },
});

const BillSchema = new mongoose.Schema({
  client: { type: mongoose.Schema.Types.ObjectId, ref: "Client" },
  clientName: { type: String },
  clientPhone: { type: String },
  clientAddress: { type: String },
  staff: { type: mongoose.Schema.Types.ObjectId, ref: "Staff" },
  staffName: { type: String },
  items: [BillItemSchema],
  // subtotal before discount (derived from items)
  subtotal: { type: Number },
  // percent discount applied to subtotal (0-100)
  discountPercent: { type: Number, default: 0 },
  // absolute discount amount (derived)
  discountAmount: { type: Number, default: 0 },
  // final payable total after discount
  total: { type: Number, required: true },
  paid: { type: Boolean, default: false },
  // optional appointment/service window
  date: { type: Date, default: Date.now },
  dateFrom: { type: Date },
  timeFrom: { type: String },
  timeTo: { type: String },
});

module.exports = mongoose.model("Bill", BillSchema);
