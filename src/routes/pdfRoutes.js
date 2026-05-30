const express = require('express');
const router = express.Router();
const { generatePdf } = require('../controllers/pdfController');
const { requireApiKey } = require('../middleware/apiKey');

router.post('/generate-pdf', requireApiKey, generatePdf);

module.exports = router;
