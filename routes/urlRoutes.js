const express = require("express");
const router = express.Router();
const { nanoid } = require("nanoid");
const Url = require("../models/Url");

router.get("/", (req, res) => {
  res.sendFile("index.html", { root: "public" });
});

router.post("/shorten", async (req, res) => {
  const { url } = req.body;

  if (!url) return res.status(400).json({ error: "URL required" });

  const shortCode = nanoid(6);

  const newUrl = await Url.create({
    originalUrl: url,
    shortCode
  });

  res.json({ short_url: `http://localhost:3000/${shortCode}` });
});

router.get("/:code", async (req, res) => {
  const url = await Url.findOne({ shortCode: req.params.code });

  if (!url) return res.status(404).send("Not found");

  url.clicks++;
  await url.save();

  res.redirect(url.originalUrl);
});

module.exports = router;
