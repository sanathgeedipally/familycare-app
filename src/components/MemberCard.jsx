import React, { useState } from "react";
import MedicineItem from "./MedicineItem";

const relationEmoji = {
  Self: "🧑",
  Mother: "👩",
  Father: "👨",
  Grandparent: "🧓",
  Sibling: "🧒",
  Other: "👤",
};

const MemberCard = ({ member, onDelete, onMarkTaken, onOpenAddMedicine }) => {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="glass-card rounded-2xl mb-4 overflow-hidden">
      {/* Card header */}
      <div
        className="flex items-center justify-between px-5 py-4 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
            style={{ background: "rgba(255,255,255,0.15)" }}
          >
            {relationEmoji[member.relation] || "👤"}
          </div>
          <div>
            <h2 className="text-white font-semibold text-lg leading-tight">
              {member.name}
            </h2>
            <p className="text-white/50 text-xs">{member.relation}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-white/40 text-sm">{expanded ? "▲" : "▼"}</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(member.id);
            }}
            className="btn-danger rounded-lg px-3 py-1 text-xs font-medium"
          >
            Remove
          </button>
        </div>
      </div>

      {/* Expanded content */}
      {expanded && (
        <div
          className="px-5 pb-5"
          style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
        >
          {member.medicines.length === 0 ? (
            <p className="text-white/40 text-sm py-4 text-center">
              No medicines added yet
            </p>
          ) : (
            <div className="mt-3 space-y-3">
              {member.medicines.map((medicine) => (
                <MedicineItem
                  key={medicine.id}
                  medicine={medicine}
                  memberId={member.id}
                  onMarkTaken={onMarkTaken}
                />
              ))}
            </div>
          )}
          <button
            onClick={() => onOpenAddMedicine(member.id)}
            className="btn-glass rounded-xl px-4 py-2 text-sm mt-4 w-full"
          >
            + Add Medicine
          </button>
        </div>
      )}
    </div>
  );
};

export default MemberCard;
