import { Url } from "../models/urlModel.js";
import crypto from "crypto";

// Generate Short URL
export const createShortUrl = async (req, res) => {
  try {
    const { longurl } = req.body;

    if (!longurl) {
      return res.status(400).json({ message: "Long URL is required" });
    }

    // random short code
    const shortCode = crypto.randomBytes(3).toString("hex");

    const newUrl = new Url({
      shorturl: shortCode,
      longurl: longurl,
    });

    await newUrl.save();

    res.status(201).json({
      shortUrl: `${req.protocol}://${req.get("host")}/${shortCode}`,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// Redirect to original URL
export const redirectUrl = async (req, res) => {
  try {
    const { shorturl } = req.params;

    const url = await Url.findOne({ shorturl });

    if (!url) {
      return res.status(404).json({ message: "URL not found" });
    }

    res.redirect(url.longurl);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};