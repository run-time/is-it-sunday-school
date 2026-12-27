"use client";

import { useEffect } from 'react';
import { useAppDispatch, useAppState } from "@/state/AppStore";
import {
  get,
  getAuthReady,
  getCachedDbData,
  getDbBackup,
  getDbRef,
  isDbCacheRefreshDue,
  isUsableDbData,
  normalizeData,
  saveCachedDbData,
} from '../util/firebase';
import { getNextSunday } from "@/util/dateHelpers";

function FirebaseReader() {
  const rawNextSunday = getNextSunday();
  const calcNextSunday =
    rawNextSunday instanceof Date
      ? rawNextSunday.toISOString().slice(0, 10)
      : String(rawNextSunday ?? '');
  const year = calcNextSunday.slice(0, 4);
  const dispatch = useAppDispatch();
  const state = useAppState();

  useEffect(() => {
    let cancelled = false;
    const cachedData = getCachedDbData(year);
    const data = normalizeData(cachedData?.data ?? getDbBackup(year));
    const checkedAt = Date.now();

    dispatch({ type: "INITIAL_LOAD", payload: { key: calcNextSunday, data } });

    if (isDbCacheRefreshDue(cachedData, checkedAt)) {
      if (cachedData) {
        saveCachedDbData(year, { ...cachedData, lastCheckedAt: checkedAt });
      }

      const refreshData = async () => {
        try {
          const user = await getAuthReady();
          if (!user) {
            return;
          }

          const snapshot = await get(getDbRef(year));
          if (!snapshot.exists()) {
            console.error(`Firebase data for ${year} was not found`);
            return;
          }

          const firebaseData = snapshot.val();
          if (!isUsableDbData(firebaseData)) {
            console.error(`Firebase data for ${year} has an invalid format`);
            return;
          }

          const updatedAt = Date.now();
          saveCachedDbData(year, {
            data: firebaseData,
            fetchedAt: updatedAt,
            lastCheckedAt: updatedAt,
          });

          if (!cancelled) {
            dispatch({
              type: "REFRESH_DATA",
              payload: { key: calcNextSunday, data: normalizeData(firebaseData) },
            });
          }
          console.log(`%cFirebase data loaded for ${year}`, "color: green; font-weight: bold");
        } catch (error) {
          console.error(`Firebase data read failed for ${year}: ${error.message}`);
        }
      };

      refreshData();
    }

    return () => {
      cancelled = true;
    };
  }, [calcNextSunday, dispatch, year]);

  useEffect(() => {
    if (state.data && state?.settings?.debug) {
      console.log('state.data is now populated:', state);
    }
  }, [state]);

  return null;
}

export default FirebaseReader;
