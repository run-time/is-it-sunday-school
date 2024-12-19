const keyDate = (value) => {
  const today = new Date(value);
  const year = today.getFullYear();
  const month = (today.getMonth() + 1).toString().padStart(2, '0');
  const day = today.getDate().toString().padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const getKeys = (current) => {
  // takes in a date object and returns an array of 3 date keys [lastWeek, currentWeek, nextWeek]
  let currentSunday = new Date(current);

  let previousSunday = new Date(current);
  previousSunday.setDate(currentSunday.getDate() - 7);

  let futureSunday = new Date(current);
  futureSunday.setDate(currentSunday.getDate() + 7);

  const lastWeek = keyDate(previousSunday);
  const currentWeek = keyDate(currentSunday);
  const nextWeek = keyDate(futureSunday);

  return {
    lastWeek,
    currentWeek,
    nextWeek,
  }
}

const getTodayAndNextSunday = (DB) => {
  // get info about today
  const today = new Date();
  const dayOfWeek = today.getDay(); // 0 for Sunday, 1 for Monday, etc.
  const daysUntilNextSunday = 7 - dayOfWeek;
  let nextSunday = new Date(today);
  nextSunday.setDate(today.getDate() + daysUntilNextSunday);

  const currentWeek = keyDate(nextSunday);

  const todayFormatted = nextSunday.toLocaleDateString('en-US', { weekday: 'long' });
  const todayAnswer = (
    todayFormatted === "Sunday" && 
    (DB[currentWeek].position === "first" || DB[currentWeek].position === "third")
  );

  
  let calcRoom = "unknown";
  
  switch(DB[currentWeek].position) {
    case "first":
      calcRoom = "Sunday School";
      break;
    case "second":
      calcRoom = "EQ / RS";
      break;
    case "third":
      calcRoom = "Sunday School";
      break;
    case "fourth":
      calcRoom = "EQ / RS";
      break;
    case "fifth":
      calcRoom = "Bishop's Choice (combined)";
      break;
    default:
      // error - there can't be more than 5 sundays in a month
  }
  
  return {
    answer: todayAnswer,
    daysUntilNextSunday: daysUntilNextSunday,
    today: todayFormatted,
    nextSunday: DB[currentWeek].date,
    position: DB[currentWeek].position,
    room: calcRoom,
    title: DB[currentWeek].title || "Dave Alger",
    link: DB[currentWeek].link || "https://davealger.com",
    desc: DB[currentWeek].desc || "Faith in Every Footstep",
    talks: DB[currentWeek].talks || ["https://youtu.be/Bm7DMB4ZbGg"]
  }
}

export { keyDate, getKeys, getTodayAndNextSunday };
