import express from "express";
import Bid from "../models/Bid.js";
import Gig from "../models/Gig.js";
import mongoose from "mongoose";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

/* Create bid */
router.post("/", protect, async (req, res) => {
  const bid = await Bid.create({
    ...req.body,
    freelancerId: req.user.id,
  });
  res.json(bid);
});

/* Get bids for a gig */
router.get("/:gigId", protect, async (req, res) => {
  const bids = await Bid.find({ gigId: req.params.gigId });
  res.json(bids);
});

/* Hire logic */
router.patch("/:bidId/hire", protect, async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const bid = await Bid.findById(req.params.bidId).session(session);
    if (!bid) throw "Bid not found";

    const gig = await Gig.findById(bid.gigId).session(session);
    if (gig.status === "assigned") throw "Gig already assigned";

    await Gig.updateOne(
      { _id: gig._id },
      { status: "assigned" },
      { session }
    );

    await Bid.updateOne(
      { _id: bid._id },
      { status: "hired" },
      { session }
    );

    await Bid.updateMany(
      { gigId: gig._id, _id: { $ne: bid._id } },
      { status: "rejected" },
      { session }
    );

    await session.commitTransaction();
    res.json({ message: "Freelancer hired successfully" });

  } catch (err) {
    await session.abortTransaction();
    res.status(400).json({ error: err });
  } finally {
    session.endSession();
  }
});

export default router;   
