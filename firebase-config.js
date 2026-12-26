
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";
import { getAnalytics, isSupported } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "AIzaSyCDfFkFwElC6-WUfW2tveiiZgOpw41yyyw",
  authDomain: "danky-burguer.firebaseapp.com",
  projectId: "danky-burguer",
  storageBucket: "danky-burguer.firebasestorage.app",
  messagingSenderId: "1002982906554",
  appId: "1:1002982906554:web:1e99640f7e3436c14b0083",
  measurementId: "G-2P097S5XD6"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

isSupported()
  .then(supported => {
    if (supported) getAnalytics(app);
  })
  .catch(error => console.warn("Analytics indisponível:", error));

export default app;
