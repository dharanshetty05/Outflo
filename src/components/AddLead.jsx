"use client";
import { useState } from "react";

export default function AddLead({ onAdd }) {
  const [name, setName] = useState("");
  const [handle, setHandle] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !handle) return;

    const res = await fetch("/api/leads", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, instagramHandle: handle }),
    });

    const data = await res.json();
    onAdd(data);

    setName("");
    setHandle("");
  };

  return (
    <div className="bg-white shadow-sm border rounded-xl p-4 mb-6">
      <h2 className="text-lg font-semibold mb-3">Add Lead</h2>

      <form onSubmit={handleSubmit} className="flex gap-3">
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
        />

        <input
          placeholder="@handle"
          value={handle}
          onChange={(e) => setHandle(e.target.value)}
          className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
        />

        <button
          type="submit"
          className="bg-black text-white px-5 rounded-lg hover:opacity-90 transition"
        >
          Add
        </button>
      </form>
    </div>
  );
}