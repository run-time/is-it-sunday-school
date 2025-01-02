/*
lesson scraper from url -- https://www.churchofjesuschrist.org/study/manual/come-follow-me-for-home-and-church-doctrine-and-covenants-2025
console.log(`"lesson": { "title": "${document.querySelector('.scripture-ref').innerText}", "description": "${document.querySelector('.title-number').innerText.split('“')[1].split('”')[0]}", "link": "${window.location.href}" }`);
*/

import { dbBackup } from "./firebase";
const DB = { ...dbBackup };

const keyDate = (value) => {
  const today = new Date(value);
  const year = today.getFullYear();
  const month = (today.getMonth() + 1).toString().padStart(2, '0');
  const day = today.getDate().toString().padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const getKeys = (current) => {
  // takes in a date object and returns an array of 3 date keys {prevKey, dateKey, nextKey}
  let currentSunday = new Date(current);

  let previousSunday = new Date(current);
  previousSunday.setDate(currentSunday.getDate() - 7);

  let futureSunday = new Date(current);
  futureSunday.setDate(currentSunday.getDate() + 7);

  const prevKey = keyDate(previousSunday);
  const dateKey = keyDate(currentSunday);
  const nextKey = keyDate(futureSunday);

  return {
    prevKey,
    dateKey,
    nextKey,
  }
}

const getSundayClassroom = (weekCount) => {
  let calcRoom = "unknown";
  
  switch(weekCount) {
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
    case "gc":
      calcRoom = "General Conference (Saturday and Sunday)";
      break;
    default:
      // error - there can't be more than 5 sundays in a month
  }

  return calcRoom;
}

const getSundayAnswer = (weekCount) => {
  return weekCount === "first" || weekCount === "third";
}

const getSundayOffset = () => {
  const today = new Date();
  const dayOfWeek = today.getDay(); // 0 for Sunday, 1 for Monday, etc.
  const sundayOffset = 7 - dayOfWeek;
  return sundayOffset;
}

function getIsCurrentWeek(sundayDate) {
  // Parse the date string and create a date in UTC
  const [year, month, day] = sundayDate.split('-').map(Number);
  const givenSunday = new Date(Date.UTC(year, month - 1, day));

  // Adjust the date to the local timezone
  const localGivenSunday = new Date(givenSunday.getTime() + givenSunday.getTimezoneOffset() * 60000);

  const today = new Date();
  
  localGivenSunday.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  const dayDiff = (localGivenSunday - today) / (1000 * 60 * 60 * 24);

  // says if it occurs in the 'past', the 'future', or 'current' week
  let when = 'unknown';
  if (dayDiff >= 0 && dayDiff <= 6) {
    when = 'current';
  } else if (dayDiff < 0) {
    when = 'past';
  } else if (dayDiff > 6) {
    when = 'future';
  }

  return when;
}

function getNextSunday() {
  function formatDateToString(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  const today = new Date();
  const dayOfWeek = today.getDay();

  // If today is Sunday, return today's date
  if (dayOfWeek === 0) {
    return today;
  }

  // Calculate the days until next Sunday
  const daysUntilNextSunday = 7 - dayOfWeek;
  // Create a new date for the next Sunday
  const nextSunday = new Date(today);
  nextSunday.setDate(today.getDate() + daysUntilNextSunday);

  // Return the next Sunday date
  return formatDateToString(nextSunday);
}

const getPageValues = (key) => {
  const dKey = new Date(`${key}`);
  dKey.setHours(0, 0, 0, 0);

  // Only add one day if the current day is not Sunday
  if (dKey.getDay() !== 0) {
    dKey.setDate(dKey.getDate() + 1);
  }

  const { prevKey, dateKey, nextKey } = getKeys(dKey);

  if (!DB[dateKey]) {
    console.error(`ERROR: No data found for dateKey: ${dateKey}`);
    return {};
  }

  const isCurrentWeek = getIsCurrentWeek(dateKey);

  const sundayDisplay = DB[dateKey].date;
  const sundayWeekCount = DB[dateKey].sundayWeekCount;
  const isSundaySchool = getSundayAnswer(sundayWeekCount);
  const sundayClassroom = getSundayClassroom(sundayWeekCount);
  const sundayOffset = getSundayOffset();
  const lesson = { ...DB[dateKey].lesson };
  const talks = { ...DB[dateKey].talks };
 
  return {
    isCurrentWeek,
    prevKey,
    nextKey,
    dateKey,
    sundayDisplay,
    isSundaySchool,
    sundayOffset,
    sundayWeekCount,
    sundayClassroom,
    lesson,
    talks
  }
}

export { getPageValues, getNextSunday };