"use client";

import { isToday, isOverdue } from "@/utils/date";

export default function TodayView({ leads, onAction }) {
  const overdue = leads.filter(
    (l) => l.nextFollowUpAt && isOverdue(l.nextFollowUpAt)
  );

  const today = leads.filter(
    (l) => l.nextFollowUpAt && isToday(l.nextFollowUpAt)
  );

  const newLeads = leads.filter((l) => l.status === "new");

  const Section = ({ title, items, color }) => (
    <div className="mb-6">
      <h2 className={`text-lg font-semibold mb-2 ${color}`}>
        {title} ({items.length})
      </h2>

      {items.length === 0 ? (
        <p className="text-sm text-gray-400">No items</p>
      ) : (
        <div className="space-y-2">
          {items.map((lead) => (
            <div
              key={lead._id}
              className="bg-white border rounded-lg p-3 flex justify-between items-center"
            >
              <div>
                <p className="font-medium">{lead.name}</p>
                <p className="text-xs text-gray-500">
                  {lead.instagramHandle}
                </p>
              </div>

              <button
                onClick={() => onAction(lead)}
                disabled={["followup2", "replied", "cold"].includes(lead.status)}
  className="bg-black text-white px-3 py-1 rounded disabled:opacity-40"
              >
                {lead.status === "new"
  ? "Message"
  : lead.status === "messaged"
  ? "Follow-up 1"
  : lead.status === "followup1"
  ? "Follow-up 2"
  : "Done"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div>
      <Section title="Overdue" items={overdue} color="text-red-500" />
      <Section title="Today" items={today} color="text-yellow-600" />
      <Section title="New Leads" items={newLeads} color="text-gray-700" />
    </div>
  );
}