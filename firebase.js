
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyD60QfoNanhD9l3_jqyL9ACqbYXw3D7nx8",
    authDomain: "greenmate-330de.firebaseapp.com",
    projectId: "greenmate-330de",
    storageBucket: "greenmate-330de.firebasestorage.app",
    messagingSenderId: "146956527737",
    appId: "1:146956527737:web:0c979a10cc1aca67e60ca8",
    measurementId: "G-26PFGWMCTL"
  };

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);