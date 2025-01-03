import { initializeApp } from "firebase/app";
import { getAuth, signInAnonymously } from "firebase/auth";
import { getDatabase, ref, onValue } from "firebase/database";
import dbBackup from './data.json' assert { type: 'json' };

const firebaseConfig = {
  apiKey: "AIzaSyCXMzDmklCGpAsyppIpAbWZpW0HoK336oU",
  authDomain: "is-it-sunday-school.firebaseapp.com",
  databaseURL: "https://is-it-sunday-school-default-rtdb.firebaseio.com/",
  projectId: "is-it-sunday-school",
  storageBucket: "is-it-sunday-school.appspot.com",
  messagingSenderId: "188832935639",
  appId: "1:188832935639:web:abcd1234efgh5678"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const dbRef = ref(db, 'ss/data');
const auth = getAuth();

signInAnonymously(auth)
  .then(() => {
    console.log('Signed in anonymously');
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;

    console.error(`Error signing in anonymously: ${errorCode} - ${errorMessage}`);
  });

export { dbBackup, dbRef, onValue };