const express = require("express");
require("dotenv").config();

const app = express();

app.get("/health", (_req, res) => {
  res.json({ ok: true, store: process.env.STORE_NAME || "Linyc" });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Linyc server on :${port}`));
