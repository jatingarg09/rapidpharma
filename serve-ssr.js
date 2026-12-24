// Start the same handler Vercel imports without opening a port on import.
const app = require('./api/index.js');
const port = Number(process.env.PORT || 4000);

app.listen(port, () => {
  console.log(`SSR listening at http://localhost:${port}`);
});
