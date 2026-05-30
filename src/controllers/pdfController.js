const { generatePdfFromHtml } = require('../utils/pdfGenerator');
const User = require('../models/User');

const generatePdf = async (req, res) => {
  const { html } = req.body;
  const user = req.user;

  if (!html) {
    return res.status(400).json({ message: 'HTML content is required' });
  }

  // Check usage limits
  const isFreePlan = user.subscriptionPlan === 'free';
  const limit = isFreePlan ? 50 : 1000;

  if (user.apiUsageCount >= limit) {
    return res.status(403).json({
      message: 'Usage limit exceeded. Please upgrade your plan or wait for the next billing cycle.',
    });
  }

  try {
    // Generate PDF
    const pdfBuffer = await generatePdfFromHtml(html);

    // Increment usage count
    user.apiUsageCount += 1;
    await user.save();

    // Send PDF file
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=document.pdf');
    res.setHeader('Content-Length', pdfBuffer.length);
    res.end(pdfBuffer);
  } catch (error) {
    console.error('PDF generation error:', error);
    res.status(500).json({ message: 'Error generating PDF' });
  }
};

module.exports = {
  generatePdf,
};
