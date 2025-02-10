"use strict";
var _a, _b;
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendWaitlistEmail = void 0;
const functions = require("firebase-functions");
const admin = require("firebase-admin");
const sgMail = require("@sendgrid/mail");
admin.initializeApp();
// Initialize SendGrid with API key from Firebase Config
const SENDGRID_API_KEY = (_a = functions.config().sendgrid) === null || _a === void 0 ? void 0 : _a.api_key;
const SENDGRID_FROM_EMAIL = (_b = functions.config().sendgrid) === null || _b === void 0 ? void 0 : _b.from_email;
if (!SENDGRID_API_KEY) {
    console.error('SendGrid API key is not configured');
}
sgMail.setApiKey(SENDGRID_API_KEY || '');
exports.sendWaitlistEmail = functions.firestore
    .document('waitlist/{docId}')
    .onCreate(async (snap, context) => {
    if (!SENDGRID_API_KEY || !SENDGRID_FROM_EMAIL) {
        console.error('SendGrid configuration is missing');
        return;
    }
    const data = snap.data();
    const userEmail = data.email;
    try {
        const msg = {
            to: userEmail,
            from: SENDGRID_FROM_EMAIL,
            bcc: 'info@essentur.com',
            subject: 'Welcome to Stockpilot!',
            text: 'Hi,  Thank you for joining the Stockpilot AI waitlist! We’re excited to have you on board and appreciate your trust in us.  As a token of our gratitude, we’re offering you a 50% discount when Stockpilot officially launches. You’ll receive a unique discount code in our next email once the product is ready.  While Stockpilot is still in development, we can start implementing the product in your business right now, with customizations tailored to your needs. Whether it’s integrating vendor information (with consent), adjusting data visualizations for your specific business challenges or anything else, we can make it happen immediately.  If you’re interested, you can book a call with us here: Stockpilot Custom Development Call  Once again, thank you for your interest in Stockpilot. We look forward to working together and keeping you updated on our progress!  Best regards, Marios Co-founder of Essentur: Developing products like Stockpilot AI for clients or as SaaS  ',
            html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #333;">Welcome to Stockpilot!</h1>
            <p>Hi,</p>
            <p>Thank you for joining the Stockpilot AI waitlist! We’re excited to have you on board and appreciate your trust in us.</p>
            <p>As a token of our gratitude, we’re offering you a <strong>50% discount</strong> when Stockpilot officially launches. You’ll receive a unique discount code in our next email once the product is ready.</p>
            <p>While Stockpilot is still in development, we can start implementing the product in your business right now, with customizations tailored to your needs. Whether it’s integrating vendor information (with consent), adjusting data visualizations for your specific business challenges or anything else, we can make it happen immediately.</p>
            <p>If you’re interested, you can book a call with us here: <a href="https://calendly.com/essentur/stockpilot-custom-development-call" target="_blank" rel="noopener noreferrer">Stockpilot Custom Development Call</a></p>
            <p>Once again, thank you for your interest in Stockpilot. We look forward to working together and keeping you updated on our progress!</p>
            <div style="margin-top: 20px; padding: 20px; background-color: #f5f5f5;">
              <p style="margin: 0;">Best regards,</p>
              <p style="margin: 5px 0;">Marios</p>
              <p style="margin: 5px 0; font-size: 0.8em;">Co-founder of Essentur: Developing products like Stockpilot AI for clients or as SaaS</p>
            </div>
          </div>
        `,
        };
        await sgMail.send(msg);
        console.log('Waitlist confirmation email sent successfully');
        // Update the document to mark email as sent
        await snap.ref.update({
            emailSent: true,
            emailSentAt: admin.firestore.FieldValue.serverTimestamp()
        });
    }
    catch (error) {
        console.error('Error sending waitlist email:', error);
        throw new functions.https.HttpsError('internal', 'Failed to send welcome email');
    }
});
//# sourceMappingURL=index.js.map