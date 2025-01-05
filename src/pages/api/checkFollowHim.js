import fetch from 'node-fetch';

export default async function handler(req, res) {
  try {
    const response = await fetch('https://followhim.co/');
    const data = await response.text();
    
    // 'data' now contains the raw HTML content

    // start by getting all the episodes from split '>EPISODE '
    const episodes = data.split('>EPISODE ');

    // throw away the first part of the split
    episodes.shift();

    // now we have an array of episodes
    const allEpisodes = {};

    episodes.forEach((episode, episodeIndex) => {
      const episodeLinks = [];
      const links = episode.split('href="https://youtu.be/');
      links.forEach((link, index) => {
        if (index > 0) {
          const url = link.split('"')[0];
          episodeLinks.push('https://youtu.be/' + url);
        }
      });

      // Extract date
      const dateMatch = episode.match(/<h4><span style="color: #b88c4d;">(.+?)<\/span><\/h4>/);
      const dateStr = dateMatch ? dateMatch[1].split(' &#8211; ')[1].trim() : `episode_${episodeIndex + 1}`;

      // Convert date to "yyyy-mm-dd" format
      const dateParts = dateStr.split(' ');
      const month = new Date(Date.parse(dateParts[0] +" 1, 2022")).getMonth() + 1;
      const day = parseInt(dateParts[1]);
      const year = new Date().getFullYear();
      const formattedDate = `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;

      allEpisodes[formattedDate] = episodeLinks;
    });

    // allEpisodes now contains all YouTube links from all episodes in the desired format
    console.log(allEpisodes);

    res.status(200).json({ raw: data, allEpisodes });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}