import config from "../config.js";
export async function handlerMetrics(_, res) {
    res.set("Content-Type", "text/html; charset=utf-8");
    const num = config.api.fileserverHits;
    res.send(`<html>
  <body>
    <h1>Welcome, Chirpy Admin</h1>
    <p>Chirpy has been visited ${num} times!</p>
  </body>
</html>`);
}
