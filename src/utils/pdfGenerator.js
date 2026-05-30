const puppeteer = require('puppeteer');

/**
 * Generates a PDF buffer from HTML content
 * @param {string} htmlContent - The raw HTML string
 * @returns {Promise<Buffer>} - The generated PDF as a buffer
 */
const generatePdfFromHtml = async (htmlContent) => {
  let browser;
  try {
    // Launch a headless browser instance
    // Note: in a production environment, you might need to pass specific args
    // to puppeteer like '--no-sandbox', '--disable-setuid-sandbox' depending on the host
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });

    const page = await browser.newPage();

    // Set the HTML content of the page
    await page.setContent(htmlContent, {
      waitUntil: 'networkidle0', // Wait until no more than 0 network connections for at least 500 ms
    });

    // Generate PDF buffer
    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true, // Includes CSS backgrounds
    });

    return pdfBuffer;
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw new Error('PDF generation failed');
  } finally {
    if (browser) {
      // Always ensure the browser is closed
      await browser.close();
    }
  }
};

module.exports = {
  generatePdfFromHtml,
};
