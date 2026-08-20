"use client";

import { useState, useEffect } from 'react';
import { useAppDispatch, useAppState } from "@/state/AppStore";
import { authReady, getDbBackup, getDbRef, normalizeData, onValue } from '../util/firebase';
import { getNextSunday } from "@/util/dateHelpers";

function FirebaseReader() {
  const calcNextSunday = getNextSunday();
  const year = calcNextSunday.slice(0, 4);
  const [data, setData] = useState(() => normalizeData(getDbBackup(year)));
  const dispatch = useAppDispatch();
  const state = useAppState();

  useEffect(() => {
    if (data && !state?.data?.data) {
      dispatch({ type: "INITIAL_LOAD", payload: { key: calcNextSunday, data } });
    }
  }, [calcNextSunday, data, dispatch, state?.data?.data]);

  useEffect(() => {
    let unsubscribe = () => {};

    authReady.then((user) => {
      if (!user) {
        return;
      }

      unsubscribe = onValue(
        getDbRef(year),
        (snapshot) => {
          if (snapshot.exists()) {
            const firebaseData = snapshot.val();
            setData(normalizeData(firebaseData));
            console.log(`%cFirebase data loaded for ${year}`, "color: green; font-weight: bold");
            console.log("Firebase JSON data:", firebaseData);
          } else {
            setData(normalizeData(getDbBackup(year)));
            console.log("%cFirebase data failed to load (using json backup)", "color: red; font-weight: bold");
          }
        },
        (error) => {
          setData(normalizeData(getDbBackup(year)));
          console.error(`Firebase data read failed (using ${year} json backup): ${error.message}`);
        }
      );
    });

    return () => unsubscribe();
  }, [year]);

  useEffect(() => {
    if (state.data && state?.settings?.debug) {
      console.log('state.data is now populated:', state);
    }
  }, [state]);

  return null;
}

export default FirebaseReader;