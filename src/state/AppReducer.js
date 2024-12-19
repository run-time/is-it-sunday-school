import DB from './data.json' assert { type: 'json' };
import { getTodayAndNextSunday, getKeys } from '../util/dateHelpers';

const data = getTodayAndNextSunday(DB);
const navKeys = getKeys(data.nextSunday);

const appInitialState = {
  navKeys,
  data
};

const appReducer = (state, action) => {
  console.log("ACTION");
  console.log(action);

  let change = { ...state };

  switch (action.type) {
    case "NEXT_WEEK": {
      console.log("NEXT_WEEK");
      break;
    }
    case "LAST_WEEK": {
      console.log("LAST_WEEK");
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
