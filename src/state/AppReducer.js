import { getPageValues } from '../util/dateHelpers';

const appSettings = {
  debug: false,
  minSunday: "2024-12-01",
  maxSunday: "2026-12-27",
  modeSwitchSunday: "2026-08-30"
};

const appInitialState = {
  data: null,
  settings: appSettings,
  view: null,
};

const appReducer = (state, action) => {
  let change = { ...state };

  switch (action.type) {
    case "INITIAL_LOAD": {
      if (state?.settings?.debug) {
        console.log("--------------------");
        console.log("INITIAL_LOAD");
        console.log({ ...action });
      }

      // if there is no payload.data then the PAGE is broken
      if (!action.payload.data) {
        console.error("ERROR: No data returned from FirebaseReader");
        break;
      }

      const values = getPageValues(action.payload.key, action.payload.data.data);

      // if there are no values, then the PAGE is broken
      if (!values) {
        console.error("ERROR: No values returned from getPageValues");
        break;
      }

      change = {
        ...change,
        view: { ...values },
        data: { ...action.payload.data.data },
        conferences: { ...action.payload.data.conferences },
        podcast: { ...action.payload.data.podcast },
      };

      if (state?.settings?.debug) {
        console.log("--------------------");
      }

      break;
    }
    case "REFRESH_DATA": {
      if (!action.payload.data) {
        console.error("ERROR: No refreshed data returned from FirebaseReader");
        break;
      }

      const currentKey = state?.view?.dateKey || action.payload.key;
      const values = getPageValues(currentKey, action.payload.data.data);
      if (!values || Object.keys(values).length === 0) {
        break;
      }

      change = {
        ...change,
        view: { ...values },
        data: { ...action.payload.data.data },
        conferences: { ...action.payload.data.conferences },
        podcast: { ...action.payload.data.podcast },
      };
      break;
    }
    case "NEXT_WEEK": {
      if (state?.settings?.debug) {
        console.log("--------------------");
        console.log("NEXT_WEEK");
        console.log({ ...action });
      }

      const values = getPageValues(state?.view?.nextKey, state?.data);
      change = { ...change, view: { ...values } };

      if (state?.settings?.debug) {
        console.log("--------------------");
      }

      break;
    }
    case "LAST_WEEK": {
      if (state?.settings?.debug) {
        console.log("--------------------");
        console.log("LAST_WEEK");
        console.log({ ...action });
      }

      const values = getPageValues(state?.view?.prevKey, state?.data);
      change = { ...change, view: { ...values } };

      if (state?.settings?.debug) {
        console.log("--------------------");
      }

      break;
    }
    default: {
      console.error(`ERROR: Unhandled action type: ${action.type}`);
    }
  }

  if (state?.settings?.debug) {
    console.log("====================");
    console.log("BEFORE");
    console.log({ ...state });
    console.log("AFTER");
    console.log({ ...change });
    console.log("====================");
  }

  return { ...change };
};

export { appInitialState, appReducer };
