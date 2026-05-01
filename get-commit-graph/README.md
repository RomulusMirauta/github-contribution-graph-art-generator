# GitHub Contribution Graph Proxy

This small backend service proxies GitHub contribution graph SVGs with CORS enabled.

## Install

```bash
npm install
```

## Run

```bash
npm start
```

## Endpoint

- `GET /api/github-graph/:username`

Example:

```bash
http://localhost:3001/api/github-graph/octocat
```

The server fetches the GitHub contributions page for the user and returns only the SVG.
