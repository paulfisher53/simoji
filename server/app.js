import { Hono } from "hono";
import { serveStatic } from "hono/bun";

const app = new Hono();

// Resources.
app.use("/*", serveStatic({ root: "./public" }));

const isDevMode = Bun.env.NODE_ENV !== "production";

const reloadScript =
  '<script>(function(){var u=(location.protocol==="https:"?"wss:":"ws:")+"//"+location.host+"/__reload";var w=new WebSocket(u);w.onmessage=function(){location.reload();};})();</script>';

// Default route.
app.get("*", async (c) => {
  const file = Bun.file("./public/template.html");
  let text = await file.text();
  if (isDevMode) {
    text = text.replace("</body>", `${reloadScript}\n</body>`);
  }

  return c.text(text, 200, { "Content-Type": "text/html" });
});

export default app;
