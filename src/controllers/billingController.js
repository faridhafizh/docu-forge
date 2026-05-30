const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const User = require('../models/User');

const handleWebhook = async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    // Stripe requires the raw body to construct the event
    // Note: make sure the webhook route is configured with `express.raw({type: 'application/json'})`
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error(`Webhook Error: ${err.message}`);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  switch (event.type) {
    case 'invoice.payment_succeeded':
      const invoice = event.data.object;
      const customerId = invoice.customer;

      if (customerId) {
        try {
          // Reset API usage count for the user on successful payment
          await User.findOneAndUpdate(
            { stripeCustomerId: customerId },
            { apiUsageCount: 0 }
          );
          console.log(`Reset usage for customer: ${customerId}`);
        } catch (error) {
          console.error(`Error updating user for customer: ${customerId}`, error);
        }
      }
      break;
    // ... handle other event types
    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  // Return a 200 response to acknowledge receipt of the event
  res.send();
};

module.exports = {
  handleWebhook,
};
