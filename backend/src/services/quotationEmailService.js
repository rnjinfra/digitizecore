
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: Number(process.env.SMTP_PORT || 465),
  secure: Number(process.env.SMTP_PORT || 465) === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const escapeHtml = (value = "") =>
  String(value).replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });

const formatCurrency = (amount) =>
  `Rs. ${Number(amount || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

const sendQuotationEmail = async ({ quotation, pdfBuffer }) => {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    throw new Error("Email service is not configured.");
  }

  if (!quotation.email) {
    throw new Error("Client email address is missing.");
  }

  if (!pdfBuffer || !Buffer.isBuffer(pdfBuffer)) {
    throw new Error("Valid quotation PDF attachment is required.");
  }

  const safeName = escapeHtml(quotation.clientName);
  const safeCompany = escapeHtml(quotation.companyName);
  const safeProject = escapeHtml(quotation.projectTitle);
  const safeQuotationNumber = escapeHtml(quotation.quotationNumber);

      const itemRows = (quotation.items || [])
    .map(
      (item) => `
        <div style="margin-bottom:12px;padding:16px;border:1px solid #eeeeee;border-radius:10px;background:#ffffff;">

          <div style="font-size:14px;font-weight:bold;color:#292522;line-height:1.6;overflow-wrap:break-word;">
            ${escapeHtml(item.description)}
          </div>

          <div style="margin-top:12px;padding-top:10px;border-top:1px solid #eeeeee;">
            <div style="font-size:12px;color:#777777;line-height:1.8;">
              Quantity: ${Number(item.quantity)}
            </div>

            <div style="font-size:12px;color:#777777;line-height:1.8;">
              Unit Price: ${formatCurrency(item.unitPrice)}
            </div>
          </div>

          <div style="margin-top:12px;padding:10px;background:#fff7f3;border-radius:6px;">
            <div style="font-size:11px;color:#777777;">Service Amount</div>
            <div style="margin-top:4px;font-size:16px;font-weight:bold;color:#B94725;">
              ${formatCurrency(item.amount)}
            </div>
          </div>

        </div>
      `
    )
    .join("");

     const paymentRows = (quotation.paymentTerms || [])
    .map(
      (term) => `
        <div style="margin-bottom:10px;padding:15px;border:1px solid #eeeeee;border-radius:9px;background:#ffffff;">

          <div style="font-size:14px;font-weight:bold;color:#292522;line-height:1.5;">
            ${escapeHtml(term.label)}
          </div>

          <div style="margin-top:5px;font-size:12px;color:#777777;">
            ${Number(term.percentage)}% of project amount
          </div>

          <div style="margin-top:12px;padding-top:10px;border-top:1px solid #eeeeee;">
            <div style="font-size:11px;color:#777777;">Payment Amount</div>
            <div style="margin-top:4px;font-size:15px;font-weight:bold;color:#B94725;">
              ${formatCurrency(term.amount)}
            </div>
          </div>

        </div>
      `
    )
    .join("");

  const notesHtml = quotation.notes
    ? `
      <div style="margin-top:24px;padding:16px;background:#f8f8f8;border-radius:8px;">
        <strong style="color:#292522;">Additional Notes</strong>
        <p style="margin-bottom:0;color:#555555;line-height:1.6;">
          ${escapeHtml(quotation.notes).replace(/\n/g, "<br>")}
        </p>
      </div>
    `
    : "";

  const companyLine = safeCompany
    ? `<div style="color:#666666;font-size:14px;margin-top:4px;">${safeCompany}</div>`
    : "";

  const html = `
    <!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <style>
    @media only screen and (max-width: 600px) {
      .email-outer {
        padding: 12px 6px !important;
      }

      .email-main {
        padding: 20px 16px !important;
      }

      .email-header {
        padding: 24px 20px !important;
      }

      .email-footer {
        padding: 20px 14px !important;
      }

      .email-title {
        font-size: 23px !important;
      }
    }
  </style>
</head>

<body style="margin:0;padding:0;background:#f3f4f6;font-family:Arial,Helvetica,sans-serif;color:#292522;">

      <table class="email-outer" width="100%" cellpadding="0" cellspacing="0" style="width:100%;padding:30px 12px;background:#f3f4f6;">
        <tr>
          <td align="center">

            <table width="100%" cellpadding="0" cellspacing="0"
              style="max-width:680px;background:#ffffff;border-radius:12px;overflow:hidden;">

              <!-- Header -->
              <tr>
                <td class="email-header" style="background:#292522;padding:30px 35px;">
                  <h1 class="email-title" style="margin:0;color:#ffffff;font-size:27px;letter-spacing:0.5px;">
                    Digitize<span style="color:#B94725;">Core</span>
                  </h1>
                  <p style="margin:8px 0 0;color:#dddddd;font-size:12px;letter-spacing:1.5px;">
                    DIGITAL TRANSFORMATION AGENCY
                  </p>
                  <p style="margin:12px 0 0;color:#bbbbbb;font-size:13px;">
                    Websites | Dashboards | Automation | CRM
                  </p>
                </td>
              </tr>

              <!-- Main Content -->
              <tr>
                <td class="email-main" style="padding:35px;">

                  <p style="font-size:15px;margin-top:0;">Dear ${safeName},</p>

                  <p style="font-size:14px;line-height:1.8;color:#555555;">
                    Thank you for considering <strong>DigitizeCore</strong>
                    for your business requirements. We appreciate the
                    opportunity to discuss your project.
                  </p>

                  <p style="font-size:14px;line-height:1.8;color:#555555;">
                    Please find attached our detailed quotation for your
                    review. The quotation outlines the proposed project
                    requirements, pricing, payment milestones and validity.
                  </p>

                  <!-- Quotation Details -->
                  <div style="margin:25px 0;padding:20px;background:#f8f8f8;border-left:4px solid #B94725;border-radius:5px;">
                    <h2 style="margin:0 0 16px;font-size:17px;color:#292522;">
                      Quotation Summary
                    </h2>

                    <table width="100%" cellpadding="6" cellspacing="0"
                      style="font-size:14px;">
                      <tr>
                        <td style="color:#777777;">Quotation Number</td>
                        <td align="right"><strong>${safeQuotationNumber}</strong></td>
                      </tr>
                      <tr>
                        <td style="color:#777777;">Project</td>
                        <td align="right"><strong>${safeProject}</strong></td>
                      </tr>
                      <tr>
                        <td style="color:#777777;">Quotation Date</td>
                        <td align="right">${formatDate(quotation.createdAt)}</td>
                      </tr>
                      <tr>
                        <td style="color:#777777;">Valid Until</td>
                        <td align="right">${formatDate(quotation.validUntil)}</td>
                      </tr>
                    </table>
                  </div>

                  <!-- Pricing -->
<h3 style="font-size:16px;margin-bottom:12px;">Project Cost Breakdown</h3>

<div>
  ${itemRows}
</div>

<div style="margin-top:18px;padding:16px;background:#f8f8f8;border-radius:10px;">

  <table width="100%" cellpadding="0" cellspacing="0"
    style="width:100%;border-collapse:collapse;font-size:13px;">

    <tr>
      <td style="padding:9px 0;color:#666666;">Subtotal</td>
      <td align="right" style="padding:9px 0;color:#292522;white-space:nowrap;">
        ${formatCurrency(quotation.subtotal)}
      </td>
    </tr>

    <tr>
      <td style="padding:9px 0;color:#666666;">
        Discount (${Number(quotation.discountPercent || 0)}%)
      </td>
      <td align="right" style="padding:9px 0;color:#292522;white-space:nowrap;">
        ${formatCurrency(quotation.discountAmount)}
      </td>
    </tr>

    <tr>
      <td style="padding:9px 0;color:#666666;">
        Tax (${Number(quotation.taxPercent || 0)}%)
      </td>
      <td align="right" style="padding:9px 0;color:#292522;white-space:nowrap;">
        ${formatCurrency(quotation.taxAmount)}
      </td>
    </tr>

    <tr>
      <td colspan="2" style="padding-top:12px;border-top:2px solid #292522;"></td>
    </tr>

    <tr>
      <td style="padding:8px 0;font-size:14px;font-weight:bold;color:#292522;">
        Total Project Amount
      </td>
      <td align="right" style="padding:8px 0;font-size:16px;font-weight:bold;color:#B94725;white-space:nowrap;">
        ${formatCurrency(quotation.totalAmount)}
      </td>
    </tr>

  </table>
</div>
                                    <!-- Payment Terms -->
                  ${
                    paymentRows
                      ? `
                        <h3 style="font-size:16px;margin:30px 0 12px;">
                          Payment Milestones
                        </h3>

                        <div>
                          ${paymentRows}
                        </div>
                      `
                      : ""
                  }

                  ${notesHtml}

                  <!-- Next Steps -->
                  <div style="margin-top:30px;padding:20px;background:#fff7f3;border-radius:8px;">
                    <h3 style="margin:0 0 10px;font-size:16px;color:#292522;">
                      Next Steps
                    </h3>
                    <p style="margin:0;font-size:14px;line-height:1.8;color:#555555;">
                      Kindly review the attached quotation. If you have any
                      questions, require clarification or would like to
                      discuss any changes, please reply to this email.
                    </p>
                    <p style="margin:12px 0 0;font-size:14px;color:#555555;">
                      We look forward to hearing from you.
                    </p>
                  </div>

                  <p style="font-size:14px;line-height:1.8;color:#555555;margin-top:30px;">
                    Thank you for your time and consideration.
                  </p>

                  <p style="font-size:14px;line-height:1.8;margin-bottom:0;">
                    Warm regards,<br>
                    <strong style="color:#292522;">Team DigitizeCore</strong><br>
                    <span style="color:#B94725;">Digital Transformation Agency</span>
                  </p>

                  ${companyLine ? "" : ""}

                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td class="email-footer" style="background:#292522;padding:22px 30px;text-align:center;">
                  <p style="margin:0;color:#ffffff;font-size:14px;font-weight:bold;">
                    DigitizeCore
                  </p>
                  <p style="margin:7px 0;color:#cccccc;font-size:12px;">
                    Transforming Businesses Through Technology
                  </p>
                  <p style="margin:0;color:#aaaaaa;font-size:11px;">
                    This is an electronically generated quotation communication.
                  </p>
                </td>
              </tr>

            </table>

          </td>
        </tr>
      </table>

    </body>
    </html>
  `;

  const text = `
Dear ${quotation.clientName},

Thank you for considering DigitizeCore for your business requirements.

Please find attached the detailed quotation for your project.

QUOTATION DETAILS
Quotation Number: ${quotation.quotationNumber}
Project: ${quotation.projectTitle}
Date: ${formatDate(quotation.createdAt)}
Valid Until: ${formatDate(quotation.validUntil)}

PROJECT COST
Subtotal: ${formatCurrency(quotation.subtotal)}
Discount: ${formatCurrency(quotation.discountAmount)}
Tax: ${formatCurrency(quotation.taxAmount)}
Total Amount: ${formatCurrency(quotation.totalAmount)}

PAYMENT MILESTONES
${(quotation.paymentTerms || [])
  .map(
    (term) =>
      `${term.label}: ${term.percentage}% - ${formatCurrency(term.amount)}`
  )
  .join("\n")}

${quotation.notes ? `ADDITIONAL NOTES\n${quotation.notes}\n` : ""}

Kindly review the attached PDF quotation. If you have any questions,
require clarification or would like to discuss any changes,
please reply to this email.

Thank you for your time and consideration.

Warm regards,
Team DigitizeCore
Digital Transformation Agency

Transforming Businesses Through Technology
  `.trim();

  return transporter.sendMail({
    from: `"DigitizeCore | Digital Transformation Agency" <${process.env.SMTP_USER}>`,
    to: quotation.email,
    subject: `Quotation ${quotation.quotationNumber} | ${quotation.projectTitle} | DigitizeCore`,
    text,
    html,
    attachments: [
      {
        filename: `${quotation.quotationNumber}.pdf`,
        content: pdfBuffer,
        contentType: "application/pdf",
      },
    ],
  });
};

module.exports = { sendQuotationEmail };
