// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// =================================================================================================
// IMPORTANT: ACTION REQUIRED
// =================================================================================================
// The Firebase error "permission-denied" is occurring because the configuration below is
// using placeholder values. To fix this, you must replace the placeholder values
// with the actual configuration from your own Firebase project.
//
// How to get your Firebase project configuration:
// 1. Go to the Firebase console: https://console.firebase.google.com/
// 2. Select your project (or create a new one).
// 3. In the project overview, click the "</>" (Web) icon to add a web app or see your existing one.
// 4. Find the "firebaseConfig" object and copy its values into the object below.
// 5. IMPORTANT: You also need to configure your Firestore security rules in the Firebase console
//    to allow read/write access. For development, you can start with test rules:
//
//    rules_version = '2';
//    service cloud.firestore {
//      match /databases/{database}/documents {
//        match /{document=**} {
//          allow read, write: if true; // WARNING: Insecure, for development only!
//        }
//      }
//    }
// =================================================================================================

// TODO: Replace the placeholder values below with your own Firebase configuration.
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
const db = getFirestore(app);

export { db };