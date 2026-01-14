import express from "express";
import Gig from "../models/Gig.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const gigs = await Gig.find();
  res.json(gigs);
});

export default router;
