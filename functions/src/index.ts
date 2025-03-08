import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

admin.initializeApp();

// SendGrid functionality has been removed as requested

// Empty placeholder function to maintain structure
export const sendWaitlistEmail = functions.firestore
  .document('waitlist/{docId}')
  .onCreate(async (snap, context) => {
    console.log('SendGrid functionality has been removed');
    
    // Update the document to mark as processed
    await snap.ref.update({
      processed: true,
      processedAt: admin.firestore.FieldValue.serverTimestamp()
    });
  });