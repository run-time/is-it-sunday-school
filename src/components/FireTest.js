"use client";
import { useState, useEffect } from 'react';
import { dbRef, onValue, dbBackup } from '../util/firebase';

function FireTest() {
  const [data, setData] = useState(dbBackup);

  useEffect(() => {
    const unsubscribe = onValue(dbRef, (snapshot) => {
      if (snapshot.exists()) {
        setData(snapshot.val());
      } else {
        setData(null);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <div>
      {data ? (
        <ul>
          {Object.keys(data).map((key) => (
            <li key={key}>{JSON.stringify(data[key])}</li>
          ))}
        </ul>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default FireTest;