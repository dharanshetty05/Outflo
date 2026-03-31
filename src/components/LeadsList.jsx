"use client";

export default function LeadsList({ leads, refresh }) {
  const markMessaged = async (lead) => {
    await fetch(`/api/leads/${lead._id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        status: "messaged",
        followUpCount: 0,
        lastContactedAt: new Date(),
        nextFollowUpAt: new Date(Date.now() + 86400000),
      }),
    });

    refresh();
  };

  return (
    <div className="space-y-3">
      {leads.map((lead) => (
        <div
          key={lead._id}
          className="bg-white border rounded-xl p-4 flex justify-between items-center shadow-sm hover:shadow-md transition"
        >
          {/* LEFT SIDE */}
          <div>
            <p className="font-semibold text-gray-900">
              {lead.name}
            </p>

            <p className="text-sm text-gray-500">
              {lead.instagramHandle}
            </p>

            <span className="text-xs px-2 py-1 rounded bg-gray-100 mt-1 inline-block">
              {lead.status}
            </span>
          </div>

          {/* RIGHT SIDE */}
          <button
            onClick={() => markMessaged(lead)}
            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
          >
            Messaged
          </button>
        </div>
      ))}
    </div>
  );
}