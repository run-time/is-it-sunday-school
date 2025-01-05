"use client";

import { useState, useEffect } from 'react';
import { useAppDispatch, useAppState } from "@/state/AppStore";
import { dbRef, onValue, dbBackup } from '../util/firebase';
import { getNextSunday } from "@/util/dateHelpers";

function FirebaseReader() {
  const [data, setData] = useState(dbBackup);
  const calcNextSunday = getNextSunday();
  const dispatch = useAppDispatch();
  const state = useAppState();

  useEffect(() => {
    if (data && !state?.data?.data) {
      dispatch({ type: "INITIAL_LOAD", payload: { key: calcNextSunday, data } });
    }
  }, [data]);

  useEffect(() => {
    const unsubscribe = onValue(dbRef, (snapshot) => {
      if (snapshot.exists()) {
        setData(snapshot.val());
        if (state?.settings?.debug) {
          console.log("%cFirebase data loaded", "color: green; font-weight: bold");
        }
      } else {
        setData(dbBackup);
        console.log("%cFirebase data failed to load (using json backup)", "color: red; font-weight: bold");
      }
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (state.data && state?.settings?.debug) {
      console.log('state.data is now populated:', state);
    }
  }, [state.data]);

  return null;
}

export default FirebaseReader;