// src/components/AddLead.jsx

"use client";
import { useState } from "react";

export default function AddLead({ onAdd }) {
  const [name, setName] = useState("");
  const [handle, setHandle] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/leads", {
      method: "POST",
      body: JSON.stringify({
        name,
        instagramHandle: handle,
      }),
    });

    const data = await res.json();

    onAdd(data);

    setName("");
    setHandle("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2"
      />
      <input
        placeholder="@handle"
        value={handle}
        onChange={(e) => setHandle(e.target.value)}
        className="border p-2"
      />
      <button className="bg-black text-white px-4">Add</button>
    </form>
  );
}