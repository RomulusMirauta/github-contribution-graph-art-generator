const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());

app.get('/', (req, res) => {
  res.send(`<!doctype html><html><head><meta charset="utf-8"><title>GitHub Graph Proxy</title></head><body><h1>GitHub Contribution Graph Proxy</h1><p>Use <code>/api/github-graph/:username</code> to fetch a contribution SVG.</p><p>Example: <a href="/api/github-graph/octocat">/api/github-graph/octocat</a></p></body></html>`);
});

app.get('/api/github-graph/:username', async (req, res) => {
  const { username } = req.params;
  const url = `https://github.com/users/${encodeURIComponent(username)}/contributions`;
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; GitHubGraphProxy/1.0; +https://github.com)',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
      }
    });
    if (!response.ok) {
      return res.status(response.status).send('GitHub user not found or unavailable');
    }
    const html = await response.text();
    const match = html.match(/<svg[^>]*>[\s\S]*?<\/svg>/i);
    if (match) {
      res.set('Content-Type', 'image/svg+xml');
      return res.send(match[0]);
    }
    return res.status(404).send('Contribution graph not found');
  } catch (err) {
    return res.status(500).send('Error fetching contribution graph: ' + err.message);
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
