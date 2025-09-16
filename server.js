// Math-solver potato app (minimal)
// Features: encode link -> token, redirect via /p/:token

const express = require("express");
const crypto = require("crypto");

const app = express();
const PORT = process.env.PORT || 3000;

// in-memory token store (reset when app restarts)
const store = {};

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// home page with form
app.get("/", (req, res) => {
  res.send(`
    <h1>Math-solver</h1>
    <form method="POST" action="/encode">
      <input name="url" placeholder="https://youtube.com" style="width:300px;" />
      <button type="submit">Make potato link</button>
    </form>
    <p>Press "0" to panic (go to example.com)</p>
    <script>
      window.addEventListener('keydown', e => {
        if(e.key === '0') window.location='https://example.com';
      });
    </script>
  `);
});

// encode endpoint
app.post("/encode", (req, res) => {
  const url = req.body.url;
  if (!url) return res.send("URL required");

  const token = crypto.randomBytes(3).toString("hex"); // short hex
  store[token] = url.startsWith("http") ? url : "https://" + url;

  res.send(`
    <p>Potato link: <a href="/p/${token}">${req.protocol}://${req.get("host")}/p/${token}</a></p>
    <a href="/">Back</a>
  `);
});

// redirect endpoint
app.get("/p/:token", (req, res) => {
  const target = store[req.params.token];
  if (!target) return res.status(404).send("Unknown potato token");
  res.redirect(target);
});

app.listen(PORT, () => {
  console.log("Math-solver potato running on http://localhost:" + PORT);
});
