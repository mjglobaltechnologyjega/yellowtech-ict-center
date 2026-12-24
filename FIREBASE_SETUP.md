# Firebase Live Setup Guide — YELLOWTECH & ICT CENTER

This guide connects your GitHub Pages website to **Firebase Authentication + Cloud Firestore** so that **admin approvals, rejections, payment verifications, gallery updates, and announcements sync instantly across every phone and computer**.

## 1. Create a Firebase Project
1. Go to [https://console.firebase.google.com](https://console.firebase.google.com) and click **Add project**.
2. Name it e.g. `yellowtech-ict-center`. (Analytics is optional.)

## 2. Enable Authentication
1. Open **Build → Authentication → Get started**.
2. Under **Sign-in method**, enable:
   - **Email/Password**
   - *(Optional)* **Google**
3. Under **Settings → Authorized domains**, add your GitHub Pages domain:
   - `<your-github-username>.github.io` (e.g. `mjglobaltech.github.io`)

## 3. Create Cloud Firestore Database
1. Open **Build → Firestore Database → Create database**.
2. Choose **Start in production mode** and select the region closest to Nigeria (e.g. `europe-west1` or `eur3`).
3. Open the **Rules** tab, paste the entire contents of `firestore.rules` from this repository, and click **Publish**.

## 4. Paste Your Web App Config into `js/config.js`
1. Go to **Project settings (gear icon) → General → Your apps → Web (`</>`)**.
2. Register an app (e.g. `Yellowtech Web`).
3. Copy the `firebaseConfig` object (`apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`).
4. Open `js/config.js` and replace the `YOUR_*` placeholders inside `firebase: { ... }`.

> **Security note:** The Firebase Web config in `js/config.js` is intentionally public. Real security is enforced by `firestore.rules` — **never** commit a Firebase Admin SDK service-account JSON key to GitHub.

## 5. Create the First Admin Account
1. In **Authentication → Users**, click **Add user** and create Ibrahim Nasir's admin email & strong password.
2. Copy that user's **User UID**.
3. Go to **Firestore Database → Data → Start collection**:
   - Collection ID: `admins`
   - Document ID: **paste the exact User UID**
   - Field: `role` (string) = `admin`
   - Field: `name` (string) = `Ibrahim Nasir`
   - Field: `email` (string) = *(your admin email)*
4. Save! Now open `admin.html` and sign in with that email and password.

## 6. Optional: Firebase Storage & EmailJS
- **Storage** (for receipt image uploads or gallery uploads): enable Storage and publish `storage.rules`. Note that new Firebase projects may require the Blaze pay-as-you-go plan (still has a generous free tier) for Cloud Storage.
- **EmailJS** (optional welcome emails): add your `serviceId`, `templateId`, and `publicKey` in `js/config.js`.

## 7. Verify End-to-End Flow
1. On your phone, open `register.html` and create a test student account.
2. Confirm you are automatically routed to `pending.html` (**Pending Approval Gate**) and cannot open `student-dashboard.html`.
3. On your laptop, open `admin.html`, log in as Admin, find the student under **Pending Approvals**, and click **Approve**.
4. Watch the student's phone automatically unlock `student-dashboard.html` in real time!
