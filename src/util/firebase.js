import { initializeApp } from "firebase/app";
import { getDatabase, ref, onValue } from "firebase/database";
import dbBackup from './data.json' assert { type: 'json' };

const firebaseConfig = {
  apiKey: "AIzaSyCXMzDmklCGpAsyppIpAbWZpW0HoK336oU",
  authDomain: "https://is-it-sunday-school-default-rtdb.firebaseio.com/",
  projectId: "is-it-sunday-school",
  messagingSenderId: "188832935639",
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const dbRef = ref(db, 'ss/data');

export { dbBackup, dbRef, onValue };