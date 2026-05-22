importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js');

const firebaseConfig = {
  apiKey: "AIzaSyAkN0gP7BDrZgONWvsWMHH7zHrRojlaUSc",
  authDomain: "ne-lo-message.firebaseapp.com",
  databaseURL: "https://ne-lo-message-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "ne-lo-message",
  storageBucket: "ne-lo-message.firebasestorage.app",
  messagingSenderId: "291565725406",
  appId: "1:291565725406:web:84395d001e385474a7844f",
  measurementId: "G-N14XYB91B4"
};

firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('[sw.js] Háttérben érkezett push üzenet: ', payload);

  const notificationTitle = payload.notification?.title || "Új értesítés!";
  const notificationOptions = {
    body: payload.notification?.body || "Kattints a megtekintéshez.",
    icon: payload.notification?.icon || "https://cdn-icons-png.flaticon.com/512/3119/3119338.png",
    badge: "https://cdn-icons-png.flaticon.com/512/3119/3119338.png",
    data: payload.data
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});