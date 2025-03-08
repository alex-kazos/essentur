"use strict";
var _a, _b;
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendWaitlistEmail = void 0;
const functions = require("firebase-functions");
const admin = require("firebase-admin");

admin.initializeApp();

// SendGrid functionality has been removed as requested

// Empty placeholder function to maintain structure
exports.sendWaitlistEmail = functions.firestore
    .document('waitlist/{docId}')
    .onCreate(async (snap, context) => {
    console.log('SendGrid functionality has been removed');
    
    // Update the document to mark as processed
    await snap.ref.update({
        processed: true,
        processedAt: admin.firestore.FieldValue.serverTimestamp()
    });
});
//# sourceMappingURL=index.js.map