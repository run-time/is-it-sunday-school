import DB from './sunday_list.json' assert { type: 'json' };
import { getTodayAndNextSunday } from '@/utils/date_functions';

const data = getTodayAndNextSunday(DB);

const appInitialState = {
  current: "2024-12-22",
  next: "2024-12-29",
  previous: "2024-12-15",
};

const appReducer = (state:any, action:any) => {
  let change = { ...state };

  switch (action.type) {
    case "INCREMENT": {
      change.previous = change.current;
      change.current = change.next;
      change.next = change.current; // todo current + 7days
      break;
    }
    case "DECREMENT": {
      change.next = change.current;
      change.current = change.previous;
      change.previous = change.current; // todo current - 7days
      break;
    }
    default: {
      console.error(`ERROR: Unhandled action type: ${action.type}`);
    }
  }

  console.log("BEFORE");
  console.log({ ...state });
  console.log("AFTER");
  console.log({ ...change });
  console.log("====================");

  return { ...change };
};

export { data, appInitialState, appReducer };
