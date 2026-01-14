import { useEffect, useState } from "react";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchGigs } from "../features/gigs/gigSlice";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const dispatch = useDispatch();
  const { list: gigs = [], loading } = useSelector((s) => s.gigs);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(fetchGigs(search));
    }, 400);

    return () => clearTimeout(timer);
  }, [dispatch, search]);

  if (loading) return <p className="p-6">Loading gigs...</p>;

  return (
    <div className="p-6">
      <input
        className="border p-2 mb-4 w-full"
        placeholder="Search gigs"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {gigs.length === 0 && (
        <p className="text-gray-500">No gigs found</p>
      )}

      {gigs.map((g) => (
        <Link key={g._id} to={`/gig/${g._id}`}>
          <div className="border p-4 mb-3 hover:bg-gray-100">
            <h2 className="font-bold">{g.title}</h2>
            <p>{g.description}</p>
            <p className="text-green-600">₹{g.budget}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
