import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBtht7fJHPZX64YTCkEYDj3kwMihMOV6kA",
  authDomain: "kitchen-exam-semi07717.firebaseapp.com",
  projectId: "kitchen-exam-semi07717",
  storageBucket: "kitchen-exam-semi07717.firebasestorage.app",
  messagingSenderId: "140972677706",
  appId: "1:140972677706:web:44ba3bc3da5fe3a98b24b3"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
