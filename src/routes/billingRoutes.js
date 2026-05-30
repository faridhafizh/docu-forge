const express = require('express');
const router = express.Router();
const { handleWebhook } = require('../controllers/billingController');

// Stripe webhook must receive the raw body
router.post(
  '/webhook',
  express.raw({ type: 'application/json' }),
  handleWebhook
);

module.exports = router;
