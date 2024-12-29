import { getPageValues } from '../util/dateHelpers';

const appInitialState = {
  minSunday: "2024-12-01",
  maxSunday: "2025-12-28"
};

const appReducer = (state, action) => {
  // console.log("ACTION");
  // console.log(action);

  let change = { ...state };

  switch (action.type) {
    case "INITIAL_LOAD": {
      // console.log("INITIAL_LOAD");
      const values = getPageValues(action.payload.key);

      // if there are no values, then the PAGE is broken
      if (!values) {
        console.error("ERROR: No values returned from getPageValues");
        break;
      }

      change = { ...state, ...values };
      break;
    }
    case "NEXT_WEEK": {
      // console.log("NEXT_WEEK");
      const values = getPageValues(state.nextKey);
      change = { ...state, ...values };
      break;
    }
    case "LAST_WEEK": {
      // console.log("LAST_WEEK");
      const values = getPageValues(state.prevKey);
      change = { ...state, ...values };
      break;
    }
    default: {
      console.error(`ERROR: Unhandled action type: ${action.type}`);
    }
  }

  // console.log("BEFORE");
  // console.log({ ...state });
  // console.log("AFTER");
  // console.log({ ...change });
  // console.log("====================");

  return { ...change };
};

export { appInitialState, appReducer };
