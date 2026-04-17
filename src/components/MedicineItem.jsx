import React from "react";

const slotIcon = { morning: "🌅", afternoon: "☀️", night: "🌙" };

const MedicineItem = ({ medicine, memberId, onMarkTaken }) => {
  const today = new Date().toISOString().split("T")[0];

  return (
    <div
      className="rounded-xl p-4"
      style={{
        background: "rgba(255,255,255,0.08)",
        border: "1px solid rgba(255,255,255,0.12)",
      }}
    >
      <div className="flex items-start justify-between mb-2">
        <div>
          <h4 className="text-white font-semibold text-base">
            {medicine.name}
          </h4>
          <p className="text-white/50 text-xs mt-0.5">{medicine.dose}</p>
        </div>
      </div>

      {medicine.instructions ? (
        <p className="text-white/40 text-xs italic mb-3">
          {medicine.instructions}
        </p>
      ) : null}

      <div className="flex flex-wrap gap-2">
        {medicine.schedule.map((slot) => {
          const isTaken = medicine.takenToday[today]?.includes(slot);
          return (
            <button
              key={slot}
              onClick={() => onMarkTaken(memberId, medicine.id, slot)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize flex items-center gap-1.5 transition-all ${
                isTaken ? "slot-taken" : "slot-pending"
              }`}
            >
              <span>{slotIcon[slot]}</span>
              {slot}
              <span>{isTaken ? "✓" : "○"}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default MedicineItem;
