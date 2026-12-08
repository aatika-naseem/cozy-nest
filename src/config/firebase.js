import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyDGyenIsfzKeofKcQ8gw1fFNoI_7EmiKY8",
    authDomain: "expo-app-7da9c.firebaseapp.com",
    projectId: "expo-app-7da9c",
    storageBucket: "expo-app-7da9c.firebasestorage.app",
    messagingSenderId: "279659368445",
    appId: "1:279659368445:web:52042621cb45cc4d2ad394",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);