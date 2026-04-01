"use client";

import { useEffect, useState } from "react";
import AddLead from "@/components/AddLead";
import TodayView from "@/components/TodayView";
import { getNextAction } from "@/lib/leadActions";

export default function Home() {
  const [leads, setLeads] = useState([]);

  const fetchLeads = async () => {
    const res = await fetch("/api/leads");
    const data = await res.json();
    setLeads(data);
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleAction = async (lead) => {
  const update = getNextAction(lead);

  if (!update) return;

  await fetch(`/api/leads/${lead._id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(update),
  });

  fetchLeads();
};

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-2xl mx-auto">
        <AddLead
          onAdd={(lead) => setLeads([lead, ...leads])}
        />

        <TodayView leads={leads} onAction={handleAction} />
      </div>
    </div>
  );
}