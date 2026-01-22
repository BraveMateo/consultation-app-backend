const express = require("express");
const router = express.Router();
const Payment = require("../models/Payment");
const Message = require("../models/Message");
const axios = require("axios");

// Flutterwave webhook
router.post("/flutterwave", async (req, res) => {
  const event = req.body;
  const tx_ref = event.data.tx_ref;

  try {
    // Step 1: Find payment record
    const payment = await Payment.findOne({ reference: tx_ref });
    if (!payment) return res.status(404).send("Payment not found");

    // Step 2: Verify payment successful and amount
    if (event.data.status === "successful" && event.data.amount === 3000) {
      payment.status = "success";
      await payment.save();

      // Step 3: Mark corresponding message as paid
      const message = await Message.findOne({
        userId: payment.userId,
        paid: false,
      });
      if (message) {
        message.paid = true;
        await message.save();

        // Step 4: Send SMS to pastor
        const smsText = `NEW PAID PRAYER REQUEST\n\nName: ${event.data.customer.name}\nMessage:\n${message.message}`;

        await axios.post(
          "https://apisms.beem.africa/v1/send",
          {
            source_addr: "PRAYER",
            message: smsText,
            recipients: [
              { recipient_id: 1, dest_addr: process.env.PASTOR_PHONE },
            ],
          },
          {
            auth: {
              username: process.env.BEEM_API_KEY,
              password: process.env.BEEM_SECRET_KEY,
            },
          },
        );
      }
    }

    res.sendStatus(200);
  } catch (err) {
    console.error(err);
    res.sendStatus(500);
  }
});

module.exports = router;
