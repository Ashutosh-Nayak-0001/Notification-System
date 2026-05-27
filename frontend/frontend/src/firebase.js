import { initializeApp } from "firebase/app";

import {
  getMessaging,
  getToken,
  onMessage
} from "firebase/messaging";

const firebaseConfig = {

  apiKey: "YOUR_API_KEY",

  authDomain:
    "YOUR_PROJECT.firebaseapp.com",

  projectId: "YOUR_PROJECT_ID",

  storageBucket:
    "YOUR_PROJECT.appspot.com",

  messagingSenderId:
    "YOUR_SENDER_ID",

  appId: "YOUR_APP_ID"
};

const app =
  initializeApp(firebaseConfig);

export const messaging =
  getMessaging(app);

export const generateToken =
  async () => {

    const permission =
      await Notification.requestPermission();

    if (permission !== "granted") {

      alert(
        "Notification permission denied"
      );

      return;
    }

    const token = await getToken(
      messaging,
      {
        vapidKey:
          "YOUR_VAPID_KEY"
      }
    );

    console.log(
      "FCM TOKEN:",
      token
    );

    return token;
};

export const onMessageListener = () =>
  new Promise((resolve) => {

    onMessage(
      messaging,
      (payload) => {

        resolve(payload);
      }
    );
});