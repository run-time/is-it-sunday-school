const keyDate = (value: string | number | Date): string => {
  const today = new Date(value);
  const year = today.getFullYear();
  const month = (today.getMonth() + 1).toString().padStart(2, '0');
  const day = today.getDate().toString().padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const getTodayAndNextSunday = (DB:any) => {
  // Get today's day
  const today = new Date();
  const dayOfWeek = today.getDay(); // 0 for Sunday, 1 for Monday, etc.

  // Get the next Sunday
  const daysUntilNextSunday = 7 - dayOfWeek; 
  const nextSunday = new Date(today);
  nextSunday.setDate(today.getDate() + daysUntilNextSunday);

  // Format the dates if needed
  const todayFormatted = nextSunday.toLocaleDateString('en-US', { weekday: 'long' });
  // const nextSundayFormatted = nextSunday.toLocaleDateString('en-US', dateOptions);
  const nextKey = keyDate(nextSunday);
  const todayAnswer = (
    todayFormatted === "Sunday" && 
    (DB[nextKey].position === "first" || DB[nextKey].position === "third")
  );
  
  let calcRoom = "unknown";
  
  switch(DB[nextKey].position) {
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
    nextSunday: DB[nextKey].date,
    position: DB[nextKey].position,
    room: calcRoom,
    title: DB[nextKey].title || "Dave Alger",
    link: DB[nextKey].link || "https://davealger.com",
    desc: DB[nextKey].desc || "Faith in Every Footstep",
    talks: DB[nextKey].talks || ["https://youtu.be/Bm7DMB4ZbGg"]
  }
}

export { keyDate, getTodayAndNextSunday };
