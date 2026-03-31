"use client";

import { useEffect, useState } from "react";
import AddLead from "@/components/AddLead";
import LeadsList from "@/components/LeadsList";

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

  return (
    <div className="min-h-screen bg-gray-50 p-6">
  <div className="max-w-2xl mx-auto">
    <AddLead onAdd={(lead) => setLeads([lead, ...leads])} />
    <LeadsList leads={leads} refresh={fetchLeads} />
  </div>
</div>
  );
}