const { createServer } = require("http");
const { parse } = require("url");
const next = require("next");

// Always run in production mode
const app = next({ dev: false });
const handle = app.getRequestHandler();

// Default port (used by OVI Node app setup)
const port = process.env.PORT || 3001;

app.prepare().then(() => {
  createServer((req, res) => {
    const parsedUrl = parse(req.url, true);
    handle(req, res, parsedUrl);
  }).listen(port, (err) => {
    if (err) throw err;
    console.log(`🚀 Next.js running on http://localhost:${port}`);
  });
});
