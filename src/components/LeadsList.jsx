// src/components/LeadsList.jsx

"use client";

export default function LeadsList({ leads, refresh }) {
  const markMessaged = async (lead) => {
    const res = await fetch(`/api/leads/${lead._id}`, {
      method: "PATCH",
      body: JSON.stringify({
        status: "messaged",
        lastContactedAt: new Date(),
        followUpCount: 0,
        nextFollowUpAt: new Date(Date.now() + 86400000),
      }),
    });

    await res.json();
    refresh();
  };

  return (
    <div className="mt-4 space-y-2">
      {leads.map((lead) => (
        <div key={lead._id} className="border p-3 flex justify-between">
          <div>
            <p className="font-semibold">{lead.name}</p>
            <p className="text-sm text-gray-500">
              {lead.instagramHandle}
            </p>
            <p className="text-xs">{lead.status}</p>
          </div>

          <button
            onClick={() => markMessaged(lead)}
            className="bg-green-500 text-white px-3"
          >
            Messaged
          </button>
        </div>
      ))}
    </div>
  );
}