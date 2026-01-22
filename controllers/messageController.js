const Message = require("../models/Message");
const Payment = require("../models/Payment");
const axios = require("axios");

// Submit message + create payment reference
exports.submitMessage = async (req, res) => {
  const { message } = req.body;
  const userId = req.user.id;

  try {
    // Step 1: Save the message temporarily (paid = false)
    const newMessage = new Message({ userId, message, paid: false });
    await newMessage.save();

    // Step 2: Create Flutterwave payment link
    const paymentData = {
      tx_ref: "PRAYER_" + Date.now(),
      amount: 3000,
      currency: "TZS",
      redirect_url: "https://yourwebsite.com/payment-success",
      customer: {
        email: req.user.email,
        name: req.user.name,
      },
      customizations: {
        title: "Prayer Request",
        description: "Paid prayer support",
      },
    };

    // Optional: Save payment record with pending status
    const payment = new Payment({
      userId,
      amount: 3000,
      method: "M-PESA",
      status: "pending",
      reference: paymentData.tx_ref,
    });
    await payment.save();

    res.json({
      message: "Payment initiated",
      paymentData,
      messageId: newMessage._id,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
