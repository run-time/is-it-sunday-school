/**
 * Helper script to convert Follow Him Podcast YouTube data to data.json format
 * 
 * To use:
 * 1. Visit: https://www.youtube.com/@FollowHimPodcast/videos
 * 2. Scroll down the page to load more videos
 * 3. Open browser dev tools console
 * 4. Run the one-liner to get video data
 * 5. Paste the output into the RAW_YOUTUBE_DATA variable below
 * 6. Run: npm run podcast-data
 * 7. Inspect scripts/podcast-output.json and copy to data.json file if it looks good
 * 
 * One-liner to run in console:
 * (() => {  let THE_LIST = ""; document.querySelectorAll("#video-title-link").forEach((n) => { THE_LIST += `{ title: "${ n.title }", id: "${n.data.watchEndpoint.videoId}" },\n`; }); console.log(THE_LIST);  })();
 */

// Paste the output from the browser console one-liner here
const RAW_YOUTUBE_DATA = `
{ title: "Voices of the Restoration #12 • Baptism for Our Ancestors • Dr. Gerrit Dirkmaat • Nov 3 - 9", id: "A_xZw6Qw5No" },
{ title: "The Name that Found Her • followHIM Favorites • November 3-9 • Come Follow Me", id: "vQHNntug3vA" },
{ title: "Doctrine & Covenants 125-128 Part 2 • Dr. Jordan Watkins • November 3-9 • Come Follow Me", id: "kAtX41UogZY" },
{ title: "Doctrine & Covenants 125-128 Part 1 • Dr. Jordan Watkins • November 3-7 • Come Follow Me", id: "7cyLDr3RF2M" },
{ title: "Voices of the Restoration #11 • The Relief Society • Dr. Gerrit Dirkmaat • Oct 27-Nov 2 •", id: "q8CSEMP2w4o" },
{ title: "Two Inches. One Decision. • followHIM Favorites • October 27 - November 2 • Come Follow Me", id: "PZOPL9xNakI" },
{ title: "Doctrine & Covenants 124 Part 2 • Dr. Liz Darger • Oct 27 - Nov 2 • Come Follow Me", id: "unp8DctSVRc" },
{ title: "Doctrine & Covenants 124 Part 1 • Dr. Liz Darger • Oct 27 - Nov 2 • Come Follow Me", id: "q8qgF43WlVY" },
{ title: "Voices of the Restoration #10 • Liberty Jail • Dr. Gerrit Dirkmaat • Oct 20-26 • Come Follow Me", id: "pyu3IdC3Ejk" },
{ title: "Broken, but Not Down • followHIM Favorites • October 20-26 • Come Follow Me", id: "mTbw5uiKvhQ" },
{ title: "Doctrine & Covenants 121-123 Part 2 • Dr. David Holland • Oct 20 - Oct 26 • Come Follow Me", id: "zcGqYwKkYCs" },
{ title: "Doctrine & Covenants 121-123 Part 1 • Dr. David Holland • Oct 20 - Oct 26 • Come Follow Me", id: "ZbxE0Fzsed4" },
{ title: "Faith Paid My Tuition • followHIM Favorites • October 13-19 • Come Follow Me", id: "1nhRfVyaIqI" },
{ title: "Doctrine & Covenants 115-120 Part 2 • Dr. Alex Baugh • Oct 13 - Oct 19 • Come Follow Me", id: "8M_z0z0JVdU" },
{ title: "Doctrine & Covenants 115-120 Part 1 • Dr. Alex Baugh • Oct 13 - Oct 19 • Come Follow Me", id: "TXKS2FSCY28" },
`;

// Parse the date range from title and convert to Sunday date
// currentYear parameter is passed in and tracked across calls
function parseDateToSunday(fullTitle, currentYear) {
  const monthMap = {};
  const monthNames = [
    ['jan', 'january'], ['feb', 'february'], ['mar', 'march'],
    ['apr', 'april'], ['may'], ['jun', 'june'],
    ['jul', 'july'], ['aug', 'august'], ['sep', 'sept', 'september'],
    ['oct', 'october'], ['nov', 'november'], ['dec', 'december']
  ];
  
  // Build case-insensitive month map
  monthNames.forEach((names, index) => {
    names.forEach(name => {
      monthMap[name.toLowerCase()] = index;
    });
  });

  // Split on bullet separator and look for date patterns in any part
  const parts = fullTitle.split('•').map(part => part.trim());
  
  // Date patterns to try
  const patterns = [
    /(\w+)\s+(\d+)\s*-\s*(\w+)\s+(\d+)/i,  // Oct 27 - Nov 2 or October 27 - November 2
    /(\w+)\s+(\d+)\s*-\s*(\d+)/i,          // Nov 3 - 9 or November 3-9
    /(\w+)\s+(\d+)-(\d+)/i                 // Sept 22-28 or Aug 18-24
  ];

  for (const part of parts) {
    for (const pattern of patterns) {
      const match = part.match(pattern);
      if (match) {
        let month1, month2, day1, day2;
        
        if (match[4]) {
          // Pattern 1: Has two months (Oct 27 - Nov 2)
          month1 = match[1];
          day1 = parseInt(match[2]);
          month2 = match[3];
          day2 = parseInt(match[4]);
        } else {
          // Pattern 2 or 3: Same month (Nov 3 - 9 or Nov 3-9)
          month1 = month2 = match[1];
          day1 = parseInt(match[2]);
          day2 = parseInt(match[3]);
        }
        
        // Use the end date (the Sunday) and convert month name to index
        const monthIndex = monthMap[month2.toLowerCase()];
        if (monthIndex === undefined) continue; // Skip if month not recognized
        
        // Use the year passed in from parseYouTubeData
        const date = new Date(currentYear, monthIndex, day2);
        
        // Check if the date is a Sunday (0 = Sunday)
        // If not, move to the next Sunday
        const dayOfWeek = date.getDay();
        if (dayOfWeek !== 0) {
          const daysUntilSunday = 7 - dayOfWeek;
          date.setDate(date.getDate() + daysUntilSunday);
        }
        
        // Format as YYYY-MM-DD
        const formattedDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
        return { date: formattedDate, month: monthIndex };
      }
    }
  }
  
  return null;
}

// Parse the raw YouTube data into structured format
function parseYouTubeData(rawData) {
  // Extract video objects from the raw string
  const videoMatches = [...rawData.matchAll(/\{\s*title:\s*"([^"]+)",\s*id:\s*"([^"]+)"\s*\}/g)];
  
  const videos = videoMatches.map(match => ({
    title: match[1],
    id: match[2],
    raw: match[1] // Store the original full title for debugging
  }));

  // Track year as we process videos (top to bottom = newest to oldest)
  // Start with current year (2025), and decrement when months go backwards
  let currentYear = 2025;
  let lastMonth = 11; // Start with December (newest videos)
  
  // First pass: parse dates for all videos with year tracking
  const videosWithDates = videos.map((video, index) => {
    let dateResult = parseDateToSunday(video.title, currentYear);
    
    // If date found, check if we need to decrement the year
    if (dateResult) {
      // If this month is greater than the last month we saw, we've gone back a year
      // (e.g., from Jan 2026 back to Dec 2025)
      if (dateResult.month > lastMonth) {
        currentYear--;
        // Re-parse with the new year
        dateResult = parseDateToSunday(video.title, currentYear);
      }
      lastMonth = dateResult.month;
    }
    
    // If no date found, look ahead to find the next video with a date
    let date = dateResult ? dateResult.date : null;
    if (!date) {
      for (let i = index + 1; i < videos.length; i++) {
        const nextResult = parseDateToSunday(videos[i].title, currentYear);
        if (nextResult) {
          date = nextResult.date;
          break;
        }
      }
    }
    
    return {
      ...video,
      date
    };
  });

  // Group videos by date
  const groupedByDate = {};
  
  for (const video of videosWithDates) {
    if (!video.date) continue; // Skip if still no date found
    
    if (!groupedByDate[video.date]) {
      groupedByDate[video.date] = [];
    }
    
    groupedByDate[video.date].push(video);
  }

  // Sort videos within each date group
  // Order: Favorites (fun video), Part 1, Part 2
  for (const date in groupedByDate) {
    groupedByDate[date].sort((a, b) => {
      const aIsFavorite = a.title.toLowerCase().includes('favorite');
      const bIsFavorite = b.title.toLowerCase().includes('favorite');
      const aIsPart1 = a.title.toLowerCase().includes('part 1');
      const bIsPart1 = b.title.toLowerCase().includes('part 1');
      const aIsPart2 = a.title.toLowerCase().includes('part 2');
      const bIsPart2 = b.title.toLowerCase().includes('part 2');
      
      if (aIsFavorite) return -1;
      if (bIsFavorite) return 1;
      if (aIsPart1 && bIsPart2) return -1;
      if (aIsPart2 && bIsPart1) return 1;
      return 0;
    });
    
    // Convert to data.json format
    groupedByDate[date] = groupedByDate[date].map(v => {
      // Split on bullet separator and only keep the first part as title
      const titleParts = v.title.split('•').map(part => part.trim());
      let title = titleParts[0];
      
      // Extract guest (second part after splitting on •, or "followHIM Favorites" if no bullets)
      let guest = titleParts.length > 1 ? titleParts[1] : "followHIM Favorites";
      
      // Standardize "Part 1" and "Part 2" to use " - Part 1" and " - Part 2"
      title = title.replace(/\s+Part\s+1\s*$/i, ' - Part 1');
      title = title.replace(/\s+Part\s+2\s*$/i, ' - Part 2');
      
      return {
        title: title,
        url: v.id,
        guest: guest,
        raw: v.raw // Include original full title for debugging
      };
    });
  }

  return groupedByDate;
}

// Generate the JSON output
function generatePodcastJSON() {
  const parsed = parseYouTubeData(RAW_YOUTUBE_DATA);
  
  // Sort by date
  const sorted = Object.keys(parsed).sort().reduce((acc, key) => {
    acc[key] = parsed[key];
    return acc;
  }, {});
  
  // Custom formatting: each podcast object on a single line
  let output = '{\n';
  const dates = Object.keys(sorted);
  dates.forEach((date, dateIndex) => {
    const videos = sorted[date];
    output += `  "${date}": [\n`;
    videos.forEach((video, videoIndex) => {
      const isLast = videoIndex === videos.length - 1;
      output += `    {"title": "${video.title}", "url": "${video.url}", "guest": "${video.guest}", "raw": "${video.raw}"}${isLast ? '' : ','}\n`;
    });
    const isLastDate = dateIndex === dates.length - 1;
    output += `  ]${isLastDate ? '' : ','}\n`;
  });
  output += '}';
  
  return output;
}

// Main execution
console.log("=".repeat(80));
console.log("Follow Him Podcast Data Converter");
console.log("=".repeat(80));
console.log("\nConverting YouTube data to data.json format...\n");

try {
  const fs = require('fs');
  const path = require('path');
  
  const podcastData = parseYouTubeData(RAW_YOUTUBE_DATA);
  const jsonOutput = generatePodcastJSON();
  
  // Write to file
  const outputPath = path.join(__dirname, 'podcast-output.json');
  fs.writeFileSync(outputPath, jsonOutput, 'utf8');
  
  console.log("Generated JSON for podcast section:");
  console.log("=".repeat(80));
  console.log(jsonOutput);
  console.log("=".repeat(80));
  
  console.log("\n✓ Success! Output saved to: scripts/podcast-output.json");
  console.log("  Review the file and then copy it into your data.json file");
  console.log("  in the 'podcast' section, replacing the corresponding empty entries.");
  
  // Show summary
  const dates = Object.keys(podcastData).sort();
  console.log("\n" + "=".repeat(80));
  console.log("Summary:");
  console.log("=".repeat(80));
  console.log(`Found ${dates.length} weeks with podcast data:`);
  dates.forEach(date => {
    const videos = podcastData[date];
    console.log(`  ${date}: ${videos.length} videos`);
  });
  console.log("=".repeat(80));
  
  console.log("\nTo get more data:");
  console.log("1. Visit: https://www.youtube.com/@FollowHimPodcast/videos");
  console.log("2. Scroll down to load more videos");
  console.log("3. Run the one-liner in browser console:");
  console.log('   (() => {  let THE_LIST = ""; document.querySelectorAll("#video-title-link").forEach((n) => { THE_LIST += `{ title: "${ n.title }", id: "${n.data.watchEndpoint.videoId}" },\n`; }); console.log(THE_LIST);  })();');
  console.log("4. Paste the output into RAW_YOUTUBE_DATA in this script");
  console.log("5. Run: npm run podcast-data");
  
} catch (error) {
  console.error("Error processing data:", error.message);
  console.log("\nMake sure RAW_YOUTUBE_DATA is properly formatted.");
}
