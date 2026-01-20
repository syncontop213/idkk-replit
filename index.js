import express from "express";
import fetch from "node-fetch";

const app = express();

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Legend Hub Key</title>
      <style>
        body { font-family: Arial; text-align: center; background: #1e1e1e; color: #fff; padding-top: 100px; }
        #key { font-size: 48px; background: linear-gradient(90deg, #ff5722, #ff9800); padding: 30px 50px; border-radius: 20px; box-shadow: 0 0 20px #ff5722; display: inline-block; }
        h1 { font-size: 36px; margin-bottom: 40px; color: #ff9800; }
      </style>
    </head>
    <body>
      <h1>Legend Hub Key</h1>
      <div id="key">Loading…</div>
      <script>
        async function loadKey() {
          try {
            const res = await fetch('/key');
            const data = await res.json();
            document.getElementById('key').textContent = data.key;
          } catch {
            document.getElementById('key').textContent = 'Error loading key';
          }
        }
        loadKey();
        setInterval(loadKey, 10000);
      </script>
    </body>
    </html>
  `);
});

app.get("/key", async (req, res) => {
  try {
    const response = await fetch("https://legend-hub-auth-key-system-production.up.railway.app/key");
    const data = await response.json();
    res.json(data);
  } catch {
    res.status(500).json({ key: "Error fetching key" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
