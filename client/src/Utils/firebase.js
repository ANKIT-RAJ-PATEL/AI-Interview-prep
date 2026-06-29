// import { initializeApp } from "firebase/app";
// import {getAuth, GoogleAuthProvider} from "firebase/auth"
// const firebaseConfig = {
//   apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
//    authDomain: "ai-interview-44c7c.firebaseapp.com",
//   projectId: "ai-interview-44c7c",
//   storageBucket: "ai-interview-44c7c.appspot.com",
//   messagingSenderId: "862159592601",
//   appId: "1:862159592601:web:7308d702cd708076ddec08"
// };

// const app = initializeApp(firebaseConfig);

// const auth = getAuth(app);

// const provider = new GoogleAuthProvider()

// export {auth , provider}

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  // apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  apiKey:"AIzaSyDiNuYhGi-ZJBed22D8rl8pU6zvjRTGCw8",
  authDomain: "ai-interview-prep-e809a.firebaseapp.com",
  projectId: "ai-interview-prep-e809a",
  storageBucket: "ai-interview-prep-e809a.firebasestorage.app",
  messagingSenderId: "676364498683",
  appId: "1:676364498683:web:30e3507062c149c947e25e",
  measurementId: "G-YRRRB0DB2W"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider()
// const analytics = getAnalytics(app);

export {auth , provider};