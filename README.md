# Email & Notification Tester

This is a simple email sending and FCM notification project using Node.js, Express, Resend, and Firebase Admin SDK.

## Docker

To build the Docker image, navigate to the project root directory and run:

```bash
docker build -t email-test .
```

To run the Docker container:

```bash
docker run -p 3000:3000 email-test
```

This will start the application, and it will be accessible at `http://localhost:3000` in your browser.

## Features

- Send emails using the Resend API
- Send FCM notifications to tokens or topics
- Tabbed interface for switching between email and notification testing
- Responsive and user-friendly interface
- Form validation
- Success and error message display
- Environment variable configuration for security

## Prerequisites

- Node.js installed on your machine
- Resend account with API key
- Firebase project with service account key (for FCM notifications)

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd email-test
   ```

3. Install dependencies:
   ```
   npm install
   ```

4. Create a `.env` file in the root directory with your configuration:
   ```
   RESEND_API_KEY=your_resend_api_key_here
   FROM_RESEND=Test <onboarding@resend.dev>
   PORT=8989
   # Firebase configuration
   FIREBASE_PROJECT_ID=your-firebase-project-id
   ```

5. Add your Firebase service account key file:
   - Create a Firebase project at https://console.firebase.google.com/
   - Go to Project Settings > Service Accounts
   - Click "Generate new private key"
   - Download the JSON file and rename it to `serviceAccount.json`
   - Place the file in the root directory of the project

## Usage

1. Start the server:
   ```
   npm start
   ```

2. Open your browser and navigate to `http://localhost:8989`

3. Use the tabbed interface to switch between:
   
   **Email Testing:**
   - Fill in the form with:
     - To email address
     - Subject
     - Email body
   - Click "Send Email" to send the email

   **Notification Testing:**
   - Select notification type (Token or Topic)
   - Enter the target (token or topic name)
   - Enter title and body for the notification
   - Click "Send Notification" to send the FCM notification

## Project Structure

```
email-test/
├── app.js              # Main server file
├── package.json        # Project dependencies and scripts
├── .env               # Environment variables (not included in repo)
├── .gitignore         # Files and directories to ignore in git
├── README.md          # Project documentation
└── public/            # Frontend files
    ├── index.html     # Main HTML file with tabbed interface
    ├── style.css      # CSS styling
    └── script.js      # Client-side JavaScript for tab handling
```

## How It Works

### Email Testing
1. The frontend provides a form for users to input email details
2. When the form is submitted, JavaScript sends the data to the backend via a POST request
3. The Express server receives the request and uses the Resend SDK to send the email
4. The server responds with success or error messages which are displayed to the user

### Notification Testing
1. The frontend provides a form for users to input notification details
2. When the form is submitted, JavaScript sends the data to the backend via a POST request
3. The Express server receives the request and uses the Firebase Admin SDK to send the FCM notification
4. The server responds with success or error messages which are displayed to the user

## Firebase Configuration

To use the FCM notification feature:

1. Create a Firebase project at https://console.firebase.google.com/
2. Generate a service account key:
   - Go to Project Settings > Service Accounts
   - Click "Generate new private key"
   - Save the JSON file in your project directory
3. Update the `FIREBASE_SERVICE_ACCOUNT_KEY` in your `.env` file with the path to your key file
4. Uncomment and modify the Firebase initialization code in `app.js` to use your service account key

## Error Handling

The application handles various error scenarios:
- Network errors
- Invalid API credentials
- Invalid email addresses or notification targets
- Missing required fields
- Resend API errors
- Firebase Admin SDK errors

All errors are displayed to the user in a user-friendly format.
