"use client";

import React from "react";
import { AppProvider } from "../state/AppStore";
import FirebaseReader from "@/components/FirebaseReader";

export default function Home() {

  return (
      <AppProvider>
        <FirebaseReader />
      </AppProvider>
  );
}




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