# Shobdolekha informational website

A responsive, static landing website for the Shobdolekha Android app.

## Included
- Bengali / English language toggle
- Home, About, Features and Download sections
- Mobile responsive layout
- No book PDFs, reader login, admin login, or admin panel
- Firebase Hosting configuration

## Before publishing
1. Replace the text logo with the official logo if desired.
2. Add approved app screenshots only if you want them displayed.
3. When the APK is ready, replace the “Download link coming soon” message with the real APK URL.
4. Add a real contact email or social link if you want a Contact section.

## Deploy to Firebase Hosting
1. Install Node.js and Firebase CLI on a computer, or use a cloud development environment.
2. Run `npm install -g firebase-tools`
3. Run `firebase login`
4. Run `firebase init hosting` in this folder and choose `public` as the public directory. If asked to overwrite `firebase.json`, keep the supplied file.
5. Run `firebase deploy`

The default Firebase Hosting address is usually `PROJECT_ID.web.app` and `PROJECT_ID.firebaseapp.com`. To use `shobdolekha.web.app`, the Firebase project ID must be `shobdolekha` and that hosting site name must be available. The address is not reserved until Firebase Hosting is created successfully.

## Security note
This is an informational website only. Do not put Firebase service account keys, private API keys, PDFs, or private admin data in the public folder.
