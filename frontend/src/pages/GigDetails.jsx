import { useParams } from "react-router-dom";
import React from "react";
import { useEffect, useState } from "react";
import api from "../services/api";
import { useDispatch, useSelector } from "react-redux";
import { fetchBids } from "../features/bids/bidSlice";

export default function GigDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const bids = useSelector((s) => s.bids.list);
  const user = useSelector((s) => s.auth.user);

  const [message, setMessage] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    dispatch(fetchBids(id));
  }, []);

  const submitBid = async () => {
    await api.post("/bids", { gigId: id, message, price });
    dispatch(fetchBids(id));
  };

  const hire = async (bidId) => {
    await api.patch(`/bids/${bidId}/hire`);
    dispatch(fetchBids(id));
  };

  return (
    <div className="p-6">
      <h2 className="font-bold mb-3">Bids</h2>

      {bids.map((b) => (
        <div key={b._id} className="border p-3 mb-2">
          <p>{b.message}</p>
          <p>₹{b.price}</p>
          <p>Status: {b.status}</p>

          {user && b.status === "pending" && (
            <button
              onClick={() => hire(b._id)}
              className="bg-green-600 text-white px-3 py-1 mt-2"
            >
              Hire
            </button>
          )}
        </div>
      ))}

      <div className="mt-4">
        <textarea
          className="border p-2 w-full mb-2"
          placeholder="Your proposal"
          onChange={(e) => setMessage(e.target.value)}
        />
        <input
          className="border p-2 w-full mb-2"
          placeholder="Price"
          onChange={(e) => setPrice(e.target.value)}
        />
        <button
          onClick={submitBid}
          className="bg-blue-600 text-white px-4 py-2"
        >
          Submit Bid
        </button>
      </div>
    </div>
  );
}
