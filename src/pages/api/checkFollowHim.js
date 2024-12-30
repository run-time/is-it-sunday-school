import fetch from 'node-fetch';

export default async function handler(req, res) {
  try {
    const response = await fetch('https://followhim.co/');
    const data = await response.text();
    
    // 'data' now contains the raw HTML content

    // <h4><span style="color: #b88c4d;">December 30 – January 5</span></h4>
    const date = data.match(/<h4><span style="color: #b88c4d;">(.+?)<\/span><\/h4>/)[1];
    const dateParts = date.split(' &#8211; ');
    const startDate = dateParts[0].trim();
    const endDate = dateParts[1].trim();

    // <p style="text-align: center;">EPISODE 1 – The Restoration of the Gospel of Jesus Christ</p>
    const title = data.match(/<p style="text-align: center;">(.+?)<\/p>/)[1];
    const titleParts = title.split(' &#8211; ');
    const episode = titleParts[0].trim();
    const description = titleParts[1].trim();
    
    // <a class="et_pb_button et_pb_button_4 et_pb_bg_layout_light" href="https://youtu.be/rLJ0Rqk6FoY" target="_blank" data-icon="">YOUTH</a>
    const parts = data.split('href="https://youtu.be/');
    const links = [];

    parts.forEach((link, index) => {
      if (index > 0) {
        const url = link.split('"')[0];
        links.push(url);
      }
    });

    res.status(200).json({ date: { startDate, endDate }, title: { episode, description }, links });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch data' });
  }
}