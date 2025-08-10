// Import Firebase scripts needed for FCM
importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-messaging-compat.js');

// Initialize Firebase app inside the Service Worker
const firebaseConfig = {
    apiKey: "AIzaSyAO2cSIjsnRHNQOZjDf--Sttg3AGpSvqR4",
    authDomain: "push-noti-demo-74429.firebaseapp.com",
    databaseURL: "https://push-noti-demo-74429-default-rtdb.firebaseio.com",
    projectId: "push-noti-demo-74429",
    storageBucket: "push-noti-demo-74429.firebasestorage.app",
    messagingSenderId: "93761845626",
    appId: "1:93761845626:web:5aae0f85c437d083cbfec3",
    measurementId: "G-Z0RKFN91QP"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Retrieve Firebase Messaging instance
const messaging = firebase.messaging();

// Handle background notifications
messaging.onBackgroundMessage(function (payload) {
    console.log('[firebase-messaging-sw.js] Received background message ', payload);

    // Customize notification options
    const notificationTitle = payload.notification.title;
    const notificationOptions = {
        body: payload.notification.body,
        icon: payload.notification.icon
    };

    // Show notification
    return self.registration.showNotification(notificationTitle, notificationOptions);
});
