// firebaseConfig.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBeltlzh7-cE1oxpBKUiOHER1c7deRt6cg",
  authDomain: "wellfit-bdab9.firebaseapp.com",
  projectId: "wellfit-bdab9",
  storageBucket: "wellfit-bdab9.firebasestorage.app",
  messagingSenderId: "546109611439",
  appId: "1:546109611439:web:d21679ad5f29344437635a"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
