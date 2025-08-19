const express = require('express');
require('dotenv').config({quiet:true});
const { Resend } = require('resend');
const admin = require('firebase-admin');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));

// Initialize Resend
const resend = new Resend(process.env.RESEND_API_KEY);

// Initialize Firebase Admin SDK
// Note: You'll need to provide your Firebase service account key
// For now, we'll initialize with default credentials (for demonstration)
try {
  // if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
    // If you have a service account key, you can use it like this:
    const serviceAccount = require("./serviceAccount.json");
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      projectId: process.env.FIREBASE_PROJECT_ID || "your-firebase-project-id"
    });
  // } else {
  //   // Initialize with default credentials (for development)
  //   admin.initializeApp();
  // }
} catch (error) {
  console.log('Firebase not configured:', error.message);
}

// Helper function to send FCM notification
async function sendFCMNotification(notificationData) {
  try {
    // Check if Firebase is initialized
    if (!admin.apps.length) {
      throw new Error('Firebase not initialized');
    }

    const { type, target, title, body } = notificationData;
    
    // Prepare message payload
    const message = {
      notification: {
        title: title,
        body: body
      }
    };

    // Send to topic or token based on type
    if (type === 'topic') {
      message.topic = target;
    } else if (type === 'token') {
      message.token = target;
    } else {
      throw new Error('Invalid notification type. Must be "topic" or "token"');
    }

    // Send the message
    const response = await admin.messaging().send(message);
    return { success: true, response };
  } catch (error) {
    console.error('Error sending FCM notification:', error);
    return { success: false, error: error.message };
  }
}

// Routes
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

app.post('/send-email', async (req, res) => {
  try {
    const { to, subject, body } = req.body;

    const data = {
      from: process.env.FROM_RESEND,
      to: to,
      subject: subject,
      text: body
    };

    const response = await resend.emails.send(data);
    console.log('Email response:', response);
    
    res.json({
      success: true,
      message: 'Email sent successfully!',
      response: response
    });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send email: ' + error.message
    });
  }
});

// Route for sending FCM notifications
app.post('/send-notification', async (req, res) => {
  try {
    const { type, target, title, body } = req.body;
    
    // Validate input
    if (!type || !target || !title || !body) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: type, target, title, body'
      });
    }
    
    // Send notification
    const result = await sendFCMNotification({ type, target, title, body });
    
    if (result.success) {
      res.json({
        success: true,
        message: 'Notification sent successfully!',
        response: result.response
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Failed to send notification: ' + result.error
      });
    }
  } catch (error) {
    console.error('Error sending notification:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send notification: ' + error.message
    });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
