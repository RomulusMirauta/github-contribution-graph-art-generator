const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());

app.get('/api/github-graph/:username', async (req, res) => {
  const { username } = req.params;
  const url = `https://github.com/users/${encodeURIComponent(username)}/contributions`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      return res.status(404).send('GitHub user not found or unavailable');
    }
    const html = await response.text();
    const match = html.match(/<svg[\s\S]*?<\/svg>/);
    if (match) {
      res.set('Content-Type', 'image/svg+xml');
      return res.send(match[0]);
    } else {
      return res.status(404).send('Contribution graph not found');
    }
  } catch (err) {
    return res.status(500).send('Error fetching contribution graph');
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
