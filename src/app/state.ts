export const appStateType = {
  answer: true,
  room: "2",
  link: "https://www.example.com",
  title: "The Title",
  talks: ["https://www.example.com"]
};

export type AppState = typeof appStateType;

export type AppAction = { type: "SET_ANSWER"; answer: boolean };

export const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case "SET_ANSWER":
      return { ...state, answer: action.answer };
    default:
      return state;
  }
};

export type DBType = {
  [key: string]: {
    date: string;
    position: string;
    title?: string;
    link?: string;
    desc?: string;
    glink?: string;
    talks?: Array<string>;
  };
};

export const DB: DBType = {
  "2024-12-01": {
    date: "December 1, 2024",
    position: "first",
    title: "Ether 12–15",
    link: "https://www.churchofjesuschrist.org/study/manual/come-follow-me-for-home-and-church-book-of-mormon-2024/48",
    desc: "By Faith All Things Are Fulfilled",
    talks: ["https://youtu.be/Bm7DMB4ZbGg"],
  },
  "2024-12-08": {
    date: "December 8, 2024",
    position: "second",
    title: "Moroni 1–6",
    link: "https://www.churchofjesuschrist.org/study/manual/come-follow-me-for-home-and-church-book-of-mormon-2024/49",
    desc: "To Keep Them in the Right Way",
    talks: ["https://youtu.be/Bm7DMB4ZbGg"],
  },
  "2024-12-15": {
    date: "December 15, 2024",
    position: "third",
    title: "Moroni 7–9",
    link: "https://www.churchofjesuschrist.org/study/manual/come-follow-me-for-home-and-church-book-of-mormon-2024/50",
    desc: "May Christ Lift Thee Up",
    talks: ["https://youtu.be/Bm7DMB4ZbGg"],
  },
  "2024-12-22": {
    date: "December 22, 2024",
    position: "fourth",
    title: "Moroni 10",
    link: "https://www.churchofjesuschrist.org/study/manual/come-follow-me-for-home-and-church-book-of-mormon-2024/51",
    desc: "Come unto Christ, and Be Perfected in Him",
    talks: ["https://youtu.be/Bm7DMB4ZbGg"],
  },
  "2024-12-29": {
    date: "December 29, 2024",
    position: "fifth",
    title: "Christmas",
    link: "https://www.churchofjesuschrist.org/study/manual/come-follow-me-for-home-and-church-book-of-mormon-2024/52",
    desc: "He Shall Come into the World to Redeem His People",
    talks: ["https://youtu.be/Bm7DMB4ZbGg"],
  },
  "2025-01-05": {
    date: "January 5, 2025",
    position: "first",
    title: "The Restoration of the Fulness of the Gospel of Jesus Christ",
    link: "https://www.churchofjesuschrist.org/study/manual/come-follow-me-for-home-and-church-doctrine-and-covenants-2025/01-the-restoration",
    desc: "The Promised Restoration Goes Forward",
    talks: ["https://youtu.be/Bm7DMB4ZbGg"],
  },
  "2025-01-12": {
    date: "January 12, 2025",
    position: "second",
    title: "Doctrine and Covenants 1",
    link: "https://www.churchofjesuschrist.org/study/manual/come-follow-me-for-home-and-church-doctrine-and-covenants-2025/02-doctrine-and-covenants-1",
    desc: "Hearken, O Ye People",
    talks: ["https://youtu.be/Bm7DMB4ZbGg"],
  },
  "2025-01-19": { date: "January 19, 2025", position: "third" },
  "2025-01-26": { date: "January 26, 2025", position: "fourth" },
  "2025-02-02": { date: "February 2, 2025", position: "first" },
  "2025-02-09": { date: "February 9, 2025", position: "second" },
  "2025-02-16": { date: "February 16, 2025", position: "third" },
  "2025-02-23": { date: "February 23, 2025", position: "fourth" },
  "2025-03-02": { date: "March 2, 2025", position: "first" },
  "2025-03-09": { date: "March 9, 2025", position: "second" },
  "2025-03-16": { date: "March 16, 2025", position: "third" },
  "2025-03-23": { date: "March 23, 2025", position: "fourth" },
  "2025-03-30": { date: "March 30, 2025", position: "fifth" },
  "2025-04-06": { date: "April 6, 2025", position: "first" },
  "2025-04-13": { date: "April 13, 2025", position: "second" },
  "2025-04-20": { date: "April 20, 2025", position: "third" },
  "2025-04-27": { date: "April 27, 2025", position: "fourth" },
  "2025-05-04": { date: "May 4, 2025", position: "first" },
  "2025-05-11": { date: "May 11, 2025", position: "second" },
  "2025-05-18": { date: "May 18, 2025", position: "third" },
  "2025-05-25": { date: "May 25, 2025", position: "fourth" },
  "2025-06-01": { date: "June 1, 2025", position: "first" },
  "2025-06-08": { date: "June 8, 2025", position: "second" },
  "2025-06-15": { date: "June 15, 2025", position: "third" },
  "2025-06-22": { date: "June 22, 2025", position: "fourth" },
  "2025-06-29": { date: "June 29, 2025", position: "fifth" },
  "2025-07-06": { date: "July 6, 2025", position: "first" },
  "2025-07-13": { date: "July 13, 2025", position: "second" },
  "2025-07-20": { date: "July 20, 2025", position: "third" },
  "2025-07-27": { date: "July 27, 2025", position: "fourth" },
  "2025-08-03": { date: "August 3, 2025", position: "first" },
  "2025-08-10": { date: "August 10, 2025", position: "second" },
  "2025-08-17": { date: "August 17, 2025", position: "third" },
  "2025-08-24": { date: "August 24, 2025", position: "fourth" },
  "2025-08-31": { date: "August 31, 2025", position: "fifth" },
  "2025-09-07": { date: "September 7, 2025", position: "first" },
  "2025-09-14": { date: "September 14, 2025", position: "second" },
  "2025-09-21": { date: "September 21, 2025", position: "third" },
  "2025-09-28": { date: "September 28, 2025", position: "fourth" },
  "2025-10-05": { date: "October 5, 2025", position: "first" },
  "2025-10-12": { date: "October 12, 2025", position: "second" },
  "2025-10-19": { date: "October 19, 2025", position: "third" },
  "2025-10-26": { date: "October 26, 2025", position: "fourth" },
  "2025-11-02": { date: "November 2, 2025", position: "first" },
  "2025-11-09": { date: "November 9, 2025", position: "second" },
  "2025-11-16": { date: "November 16, 2025", position: "third" },
  "2025-11-23": { date: "November 23, 2025", position: "fourth" },
  "2025-11-30": { date: "November 30, 2025", position: "fifth" },
  "2025-12-07": { date: "December 7, 2025", position: "first" },
  "2025-12-14": { date: "December 14, 2025", position: "second" },
  "2025-12-21": { date: "December 21, 2025", position: "third" },
  "2025-12-28": { date: "December 28, 2025", position: "fourth" },
};

function getGospelLink(url:string) {
  return url.split('https://www.churchofjesuschrist.org/').join('gospellibrary://');
}

function keyDate(value: string | number | Date): string {
  const today = new Date(value);
  const year = today.getFullYear();
  const month = (today.getMonth() + 1).toString().padStart(2, '0');
  const day = today.getDate().toString().padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getTodayAndNextSunday() {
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
    glink: (DB[nextKey].link) ? getGospelLink(DB[nextKey].link) : "https://davealger.com",
    talks: DB[nextKey].talks || ["https://youtu.be/Bm7DMB4ZbGg"]
  }
}

export const data = getTodayAndNextSunday();











// const SundayList: React.FC = () => {
//   function getSundaysInYear(year: number): Date[] {
//     const sundays: Date[] = [];
//     const date = new Date(year, 0, 1); // Start with the first day of the year

//     // Find the first Sunday of the year
//     while (date.getDay() !== 0) {
//       date.setDate(date.getDate() + 1);
//     }

//     // Add Sundays to the array until the end of the year
//     while (date.getFullYear() === year) {
//       sundays.push(new Date(date));
//       date.setDate(date.getDate() + 7);
//     }

//     return sundays;
//   }

//   const sundaysIn2025 = getSundaysInYear(2025);

//   const elements: JSX.Element[] = [];
//   let lastMonth = "January";
//   let pos = -1;
  
//   sundaysIn2025.forEach(sunday => {
//     const positions = ["first","second","third","fourth","fifth"];
//     const key = keyDate(sunday);
//     const formattedDate = sunday.toLocaleDateString('en-US', dateOptions);
//     const curMonth = sunday.toLocaleString('en-US', { month: 'long' });
    
//     if (curMonth !== lastMonth) {
//       pos = 0;
//     } else {
//       pos += 1;
//     }

//     elements.push(<div>[ key: &quot;{key}&quot;, date: &quot;{formattedDate}&quot;, position: &quot;{positions[pos]}&quot; ],</div>);

//     lastMonth = curMonth;
//   });
  
//   return (
//     <div>
//       {elements.map((element, index) => <React.Fragment key={index}>{element}</React.Fragment>)}
//     </div>
//   )
// }