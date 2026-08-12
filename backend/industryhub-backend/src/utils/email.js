const { Resend } = require('resend');
const resend = new Resend(process.env.RESEND_API_KEY);

// ── RFQ confirmation to buyer ─────────────────────────────
const sendRFQConfirmation = async ({ to, name, rfqId, requirement }) => {
  await resend.emails.send({
    from: process.env.EMAIL_FROM,
    to,
    subject: `RFQ #${rfqId} received — IndustryHub`,
    html: `
      <h2>Hi ${name},</h2>
      <p>We've received your Request for Quotation.</p>
      <p><strong>RFQ ID:</strong> #${rfqId}</p>
      <p><strong>Requirement:</strong> ${requirement}</p>
      <p>Our team will get back to you within 24 hours.</p>
      <br/>
      <p>— IndustryHub Team</p>
    `,
  });
};

// ── Welcome email to new buyer ────────────────────────────
const sendWelcomeEmail = async ({ to, name }) => {
  await resend.emails.send({
    from: process.env.EMAIL_FROM,
    to,
    subject: `Welcome to IndustryHub, ${name}!`,
    html: `
      <h2>Welcome, ${name}!</h2>
      <p>Your buyer account has been created on IndustryHub.</p>
      <p>You can now browse products, add to cart, and raise RFQs with GST invoicing.</p>
      <br/>
      <p>— IndustryHub Team</p>
    `,
  });
};

module.exports = { sendRFQConfirmation, sendWelcomeEmail };
