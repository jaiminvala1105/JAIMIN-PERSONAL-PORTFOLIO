import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAUdtomvk_S5O7s3CVxjB5rILJaG9-VkK8",
  authDomain: "pg-verif.firebaseapp.com",
  projectId: "pg-verif",
  storageBucket: "pg-verif.firebasestorage.app",
  messagingSenderId: "671826929638",
  appId: "1:671826929638:web:b989d5ffdcad3bed385827"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
