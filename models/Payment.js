const mongoose = require("mongoose");
const PaymentSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    amount: Number,
    method: String,
    status: String,
    reference: String,
  },
  { timestamps: true },
);

module.exports = mongoose.model("Payment", PaymentSchema);
